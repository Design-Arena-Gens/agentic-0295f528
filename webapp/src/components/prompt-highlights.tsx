interface PromptHighlightsProps {
  items: {
    heading: string;
    details: string[];
  }[];
}

export function PromptHighlights({ items }: PromptHighlightsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.heading}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-100 shadow-md"
        >
          <h2 className="text-lg font-semibold text-white">{item.heading}</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            {item.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
