"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Copied");
    } catch {
      setMessage("Select the address to copy it manually.");
    }
  }

  return (
    <div className="copy">
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {message === "Copied" ? <Check size={17} /> : <Copy size={17} />}
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
