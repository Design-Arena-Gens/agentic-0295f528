"use client";

import { ClipboardDocumentIcon } from "@heroicons/react/24/outline";
import { CheckCheck } from "lucide-react";
import { useState } from "react";

interface PromptCardProps {
  title: string;
  prompt: string;
}

export function PromptCard({ title, prompt }: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (error) {
      console.error("Failed to copy prompt", error);
    }
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm shadow-lg">
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-slate-300">Google Veo 3.1</p>
          <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">{title}</h1>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-accent/20 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent/30"
        >
          {copied ? (
            <>
              <CheckCheck className="h-4 w-4" aria-hidden />
              Copied
            </>
          ) : (
            <>
              <ClipboardDocumentIcon className="h-5 w-5" aria-hidden />
              Copy Prompt
            </>
          )}
        </button>
      </header>

      <article className="mt-6 space-y-4 text-base leading-relaxed text-slate-100">
        {prompt.split("\n\n").map((paragraph, index) => (
          <p key={index} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </article>
    </section>
  );
}
