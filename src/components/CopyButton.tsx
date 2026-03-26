"use client";

import { useState, useCallback } from "react";
import { Copy, Check } from "lucide-react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers or non-HTTPS
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      aria-label={copied ? "コピーしました" : "プロンプトをコピー"}
      className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium transition-all ${
        copied
          ? "bg-emerald-600 text-white"
          : "bg-violet-600 text-white hover:bg-violet-700"
      }`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4" aria-hidden="true" />
          コピーしました
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          プロンプトをコピー
        </>
      )}
    </button>
  );
}
