"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

/**
 * "Nihai url'yi kopyala" (wiki 6.1.1) — copies the public job URL to the
 * clipboard and confirms inline. Client-only (needs the Clipboard API).
 */
export function CopyUrlButton({ url }: { url: string }) {
  const t = useTranslations("jobs");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. insecure context) — no-op.
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleCopy}
      aria-label={t("detail.copyUrlLabel")}
    >
      {copied ? (
        <Check className="text-success size-3.5" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      {copied ? t("detail.copied") : t("detail.copyUrl")}
    </Button>
  );
}
