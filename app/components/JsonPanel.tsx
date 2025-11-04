"use client";

import { useState } from "react";

function stringify(data: unknown) {
  try {
    return JSON.stringify(data, null, 2);
  } catch (error) {
    return "{}";
  }
}

export function JsonPanel({ title, data }: { title: string; data: unknown }) {
  const [copied, setCopied] = useState(false);
  const pretty = stringify(data);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pretty);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy", error);
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        <button className="btn btn-secondary" type="button" onClick={handleCopy}>
          {copied ? "Copied" : "Copy JSON"}
        </button>
      </div>
      <pre className="text-xs leading-relaxed whitespace-pre-wrap">{pretty}</pre>
    </div>
  );
}
