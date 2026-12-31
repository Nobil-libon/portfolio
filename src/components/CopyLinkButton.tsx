"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

type CopyState = "idle" | "copied" | "error";

export default function CopyLinkButton({ url, name }: { url: string; name: string }) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2800);
    return () => clearTimeout(timer);
  }, [state]);

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setState("copied");
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = url;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        setState(ok ? "copied" : "error");
      } catch {
        setState("error");
      }
    }
  }

  return (
    <div className="tv-copy-wrap">
      <button
        type="button"
        className={`button tv-copy-btn${state === "copied" ? " is-copied" : ""}`}
        onClick={handleCopy}
        aria-label={`Copy link for ${name}`}
      >
        {state === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        <span>{state === "copied" ? "Copied" : "Copy link"}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "copied"
          ? `Copied ${name} download link to clipboard.`
          : state === "error"
            ? `Unable to copy ${name} link automatically. Select the URL to copy manually.`
            : ""}
      </span>
      {state === "error" && (
        <span className="tv-copy-error" role="alert">
          Select URL to copy manually
        </span>
      )}
    </div>
  );
}
