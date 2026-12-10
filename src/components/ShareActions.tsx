import { useState, type RefObject } from "react";
import { Check, Download, Link as LinkIcon, Share2 } from "lucide-react";
import { toBlob } from "html-to-image";
import { shareText, shareUrl, totalSpent, type Purchases } from "@/lib/budgetShare";
import { trackEvent } from "@/lib/publicSubmit";
import { trackGoogleEvent } from "@/lib/analytics";
import { shortUrlFor } from "@/lib/savedBudgets";
import { useLanguage } from "@/i18n";
import { withLang } from "@/i18n/lang";

interface ShareActionsProps {
  posterRef: RefObject<HTMLDivElement>;
  purchases: Purchases;
  taxRate: number;
}

const FILE_NAME = "tax-florida-billionaires.png";

// Renders the poster at 1080px wide (1080x1920).
const renderPoster = async (node: HTMLElement): Promise<Blob | null> => {
  const options = { canvasWidth: 1080, canvasHeight: 1920, pixelRatio: 1, cacheBust: true };
  // Safari often leaves fonts out of the first render, so render once to warm up.
  await toBlob(node, options).catch(() => null);
  return toBlob(node, options);
};

const pill =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 h-12 font-display text-lg transition-opacity enabled:hover:opacity-90 aria-busy:opacity-60";

export const ShareActions = ({ posterRef, purchases, taxRate }: ShareActionsProps) => {
  const [copied, setCopied] = useState(false);
  const [activeAction, setActiveAction] = useState<"share" | "save" | null>(null);
  const busy = activeAction !== null;

  const { t, lang } = useLanguage();
  const text = shareText(taxRate, purchases, lang);
  const longUrl = withLang(shareUrl(taxRate, purchases), lang);
  const eventProps = { tax_rate: taxRate, spent: totalSpent(purchases) };
  const canNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const copyLink = async () => {
    trackGoogleEvent("copy_link_clicked", eventProps);
    trackEvent("tell_a_friend_clicked", eventProps);
    // The short link is saved while the copy is already under way, so Safari still allows it.
    const url = shortUrlFor(taxRate, purchases).then((u) => withLang(u, lang));
    const body = url.then((u) => `${text}\n${u}`);
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        const blob = body.then((t) => new Blob([t], { type: "text/plain" }));
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": blob })]);
      } else {
        await navigator.clipboard.writeText(await body);
      }
      done();
    } catch {
      try {
        await navigator.clipboard.writeText(await body);
        done();
      } catch {
        window.prompt(t.share.copyPrompt, await url);
      }
    }
  };

  const saveImage = async () => {
    if (!posterRef.current || busy) return;
    trackGoogleEvent("save_image_clicked", eventProps);
    trackEvent("save_image_clicked", eventProps);
    setActiveAction("save");
    try {
      const blob = await renderPoster(posterRef.current);
      if (!blob) return;
      const href = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = FILE_NAME;
      link.href = href;
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 10_000);
    } catch (err) {
      console.error("Failed to generate image", err);
    } finally {
      setActiveAction(null);
    }
  };

  const share = async () => {
    if (busy) return;
    trackGoogleEvent("share_clicked", eventProps);
    trackEvent("share_clicked", eventProps);
    setActiveAction("share");
    let url = longUrl;
    try {
      const [blob, short] = await Promise.all([
        posterRef.current ? renderPoster(posterRef.current).catch(() => null) : null,
        shortUrlFor(taxRate, purchases),
      ]);
      url = withLang(short, lang);
      const file = blob ? new File([blob], FILE_NAME, { type: "image/png" }) : null;
      if (file && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${text}\n${url}` });
      } else {
        await navigator.share({ text, url });
      }
    } catch (err) {
      // The person closed the share menu: nothing to do. Anything else: fall back to the link.
      if ((err as DOMException)?.name !== "AbortError") {
        try {
          await navigator.share({ text, url });
        } catch {
          /* closed */
        }
      }
    } finally {
      setActiveAction(null);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {canNativeShare && (
        <button type="button" onClick={share} disabled={busy} aria-busy={activeAction === "share"} className={`${pill} bg-primary text-primary-foreground`}>
          <Share2 className="w-5 h-5" />
          {activeAction === "share" ? t.share.sharing : t.share.share}
        </button>
      )}
      <button
        type="button"
        onClick={copyLink}
        className={`${pill} ${canNativeShare ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}
      >
        {copied ? <Check className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
        {copied ? t.share.copied : t.share.copy}
      </button>
      <button type="button" onClick={saveImage} disabled={busy} aria-busy={activeAction === "save"} className={`${pill} bg-secondary text-secondary-foreground`}>
        <Download className="w-5 h-5" />
        {activeAction === "save" ? t.share.saving : t.share.save}
      </button>
    </div>
  );
};
