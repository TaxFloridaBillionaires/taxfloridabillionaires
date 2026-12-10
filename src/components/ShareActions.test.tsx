import { createRef } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ShareActions } from "./ShareActions";

vi.mock("html-to-image", () => ({ toBlob: vi.fn(() => new Promise(() => {})) }));
vi.mock("@/lib/publicSubmit", () => ({ trackEvent: vi.fn() }));
vi.mock("@/lib/savedBudgets", () => ({ shortUrlFor: vi.fn(async () => "https://taxfloridabillionaires.com/?s=abcdef") }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("marks only Share busy when sharing and resets after cancellation", async () => {
  let cancel: (reason: unknown) => void;
  const share = vi.fn(() => new Promise<void>((_, reject) => { cancel = reject; }));
  vi.stubGlobal("navigator", { share });
  render(<ShareActions posterRef={createRef()} purchases={{}} taxRate={1} />);
  fireEvent.click(screen.getByRole("button", { name: "Share" }));
  expect(screen.getByRole("button", { name: "Sharing…" })).toHaveAttribute("aria-busy", "true");
  expect(screen.getByRole("button", { name: "Save image" })).toHaveAttribute("aria-busy", "false");
  expect(screen.getByRole("button", { name: "Save image" })).toBeDisabled();
  await act(async () => { await Promise.resolve(); });
  await act(async () => { cancel(new DOMException("Cancelled", "AbortError")); });
  expect(screen.getByRole("button", { name: "Share" })).toBeEnabled();
  expect(screen.getByRole("button", { name: "Save image" })).toBeEnabled();
});

it("marks only Save image busy when saving", () => {
  vi.stubGlobal("navigator", { share: vi.fn() });
  const posterRef = { current: document.createElement("div") };
  render(<ShareActions posterRef={posterRef} purchases={{}} taxRate={1} />);
  fireEvent.click(screen.getByRole("button", { name: "Save image" }));
  expect(screen.getByRole("button", { name: "Saving…" })).toHaveAttribute("aria-busy", "true");
  expect(screen.getByRole("button", { name: "Share" })).toHaveAttribute("aria-busy", "false");
});