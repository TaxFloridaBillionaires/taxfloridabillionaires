import { useState, type RefObject } from "react";
import { Check, Download, Link as LinkIcon, Share2 } from "lucide-react";
import { toBlob } from "html-to-image";
import { shareText, shareUrl, totalSpent, type Purchases } from "@/lib/budgetShare";
import { trackEvent } from "@/lib/publicSubmit";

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
  "inline-flex items-center justify-center gap-2 rounded-full px-5 h-12 font-display text-lg transition-opacity hover:opacity-90 disabled:opacity-60";

export const ShareActions = ({ posterRef, purchases, taxRate }: ShareActionsProps) => {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const text = shareText(taxRate, purchases);
  const url = shareUrl(taxRate, purchases);
  const eventProps = { tax_rate: taxRate, spent: totalSpent(purchases) };
  const canNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const copyLink = async () => {
    trackEvent("tell_a_friend_clicked", eventProps);
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  };

  const saveImage = async () => {
    if (!posterRef.current || busy) return;
    trackEvent("save_image_clicked", eventProps);
    setBusy(true);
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
      setBusy(false);
    }
  };

  const share = async () => {
    if (busy) return;
    trackEvent("share_clicked", eventProps);
    setBusy(true);
    try {
      const blob = posterRef.current ? await renderPoster(posterRef.current).catch(() => null) : null;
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
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      {canNativeShare && (
        <button type="button" onClick={share} disabled={busy} className={`${pill} bg-primary text-primary-foreground`}>
          <Share2 className="w-5 h-5" />
          Share
        </button>
      )}
      <button
        type="button"
        onClick={copyLink}
        className={`${pill} ${canNativeShare ? "bg-secondary text-secondary-foreground" : "bg-primary text-primary-foreground"}`}
      >
        {copied ? <Check className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
        {copied ? "Copied" : "Copy link"}
      </button>
      <button type="button" onClick={saveImage} disabled={busy} className={`${pill} bg-secondary text-secondary-foreground`}>
        <Download className="w-5 h-5" />
        {busy ? "Working" : "Save image"}
      </button>
    </div>
  );
};
