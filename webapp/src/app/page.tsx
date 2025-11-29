import { PromptCard } from "@/components/prompt-card";
import { PromptHighlights } from "@/components/prompt-highlights";
import { masterPrompt, promptBullets, promptTitle } from "@/lib/prompt";

export default function Page() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-12 px-6 py-16">
      <PromptCard title={promptTitle} prompt={masterPrompt} />

      <div className="space-y-4">
        <header>
          <h2 className="text-2xl font-semibold text-white">Scene Breakdown</h2>
          <p className="mt-1 text-sm text-slate-300">
            Use these guardrails to keep future parts consistent as you expand the vlog.
          </p>
        </header>
        <PromptHighlights items={promptBullets} />
      </div>

      <footer className="mt-auto text-xs text-slate-400">
        Crafted for Google Veo 3.1 frame-to-video generation. Keep the character identity identical while
        exploring new food adventures.
      </footer>
    </div>
  );
}
