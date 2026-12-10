import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

const SuggestionSchema = z.object({
  type: z.literal("suggestion"),
  suggestion: z.string().trim().min(1).max(2000),
  email: z.string().trim().email().max(254).nullish(),
});

const EmailSignupSchema = z.object({
  type: z.literal("email_signup"),
  email: z.string().trim().email().max(254),
});

const EventSchema = z.object({
  type: z.literal("event"),
  event_name: z.string().trim().min(1).max(100),
  properties: z.record(z.unknown()).optional(),
});

// Same shape the site puts in long share links: "item_id-qty.item_id-qty".
const BUDGET_ITEMS = /^[a-z0-9_]+-[0-9]{1,9}(\.[a-z0-9_]+-[0-9]{1,9})*$/;
const BUDGET_CODE = /^[A-Za-z0-9]{6,10}$/;

const SaveBudgetSchema = z.object({
  type: z.literal("save_budget"),
  rate: z.number().min(0.5).max(15).multipleOf(0.5),
  items: z.string().max(2000).regex(BUDGET_ITEMS),
});

const LoadBudgetSchema = z.object({
  type: z.literal("load_budget"),
  code: z.string().regex(BUDGET_CODE),
});

const BodySchema = z.discriminatedUnion("type", [
  SuggestionSchema,
  EmailSignupSchema,
  EventSchema,
  SaveBudgetSchema,
  LoadBudgetSchema,
]);

// No 0/O, 1/l/I, so a code read aloud or retyped is hard to get wrong.
const CODE_ALPHABET = "23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
function newBudgetCode(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(bytes, (b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
}

/** The same budget always gets the same code, so repeat shares add no rows. */
async function saveBudget(rate: number, items: string): Promise<string> {
  for (let attempt = 0; attempt < 4; attempt++) {
    const existing = await admin
      .from("saved_budgets")
      .select("code")
      .eq("rate", rate)
      .eq("items", items)
      .maybeSingle();
    if (existing.error) throw existing.error;
    if (existing.data) return existing.data.code;

    const code = newBudgetCode();
    const { error } = await admin.from("saved_budgets").insert({ code, rate, items });
    if (!error) return code;
    // 23505: the code is taken, or someone saved this budget a moment ago. Try again.
    if ((error as { code?: string }).code !== "23505") throw error;
  }
  throw new Error("could not save budget");
}

const RATE_LIMITS: Record<string, { windowSec: number; max: number }> = {
  suggestion: { windowSec: 60, max: 5 },
  email_signup: { windowSec: 60, max: 5 },
  event: { windowSec: 60, max: 60 },
  save_budget: { windowSec: 60, max: 20 },
  load_budget: { windowSec: 60, max: 60 },
};

function getIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for") ?? "";
  const first = xff.split(",")[0]?.trim();
  return first || req.headers.get("x-real-ip") || "unknown";
}

async function isRateLimited(ip: string, action: string): Promise<boolean> {
  const cfg = RATE_LIMITS[action];
  const since = new Date(Date.now() - cfg.windowSec * 1000).toISOString();
  const { count, error } = await admin
    .from("rate_limit_hits")
    .select("*", { count: "exact", head: true })
    .eq("ip", ip)
    .eq("action", action)
    .gte("created_at", since);
  if (error) {
    console.error("rate limit query failed", error.message);
    return false;
  }
  return (count ?? 0) >= cfg.max;
}

async function recordHit(ip: string, action: string) {
  await admin.from("rate_limit_hits").insert({ ip, action });
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method not allowed" }, 405);

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "invalid json" }, 400);
  }

  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) {
    return json({ error: "invalid input" }, 400);
  }
  const data = parsed.data;
  const ip = getIp(req);

  if (await isRateLimited(ip, data.type)) {
    return json({ error: "Too many requests. Please wait a moment." }, 429);
  }
  await recordHit(ip, data.type);

  try {
    if (data.type === "suggestion") {
      const { error } = await admin.from("community_suggestions").insert({
        suggestion: data.suggestion,
        email: data.email ?? null,
      });
      if (error) throw error;
      return json({ ok: true });
    }
    if (data.type === "email_signup") {
      const { error } = await admin.from("email_signups").insert({ email: data.email });
      if (error) {
        if ((error as { code?: string }).code === "23505") {
          return json({ ok: true, duplicate: true });
        }
        throw error;
      }
      return json({ ok: true });
    }
    if (data.type === "event") {
      const { error } = await admin.from("events").insert({
        event_name: data.event_name,
        properties: data.properties ?? null,
      });
      if (error) throw error;
      return json({ ok: true });
    }
    if (data.type === "save_budget") {
      return json({ ok: true, code: await saveBudget(data.rate, data.items) });
    }
    if (data.type === "load_budget") {
      const { data: row, error } = await admin
        .from("saved_budgets")
        .select("rate, items")
        .eq("code", data.code)
        .maybeSingle();
      if (error) throw error;
      if (!row) return json({ error: "not found" }, 404);
      return json({ ok: true, rate: Number(row.rate), items: row.items });
    }
    return json({ error: "unsupported" }, 400);
  } catch (err) {
    console.error("submit failed", (err as Error).message);
    return json({ error: "submission failed" }, 500);
  }
});
