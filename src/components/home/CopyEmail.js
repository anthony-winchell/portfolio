"use client";

import { useEffect, useState } from "react";

// Copies the address, then says so for two seconds. The message is in a live
// region so screen readers announce it too.
export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard access can be refused; the address is still on screen.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="cursor-pointer rounded border border-line px-4 py-2 hover:border-cyan hover:text-cyan"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}
