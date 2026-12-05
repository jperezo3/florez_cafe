const DOTS = ["zafiro", "esmeralda", "sunset", "sunrise", "vodka", "cafe"];

export function MenuHeader({ title, subtitle }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-5 pt-[clamp(2rem,8vw,4rem)] text-center">
      <span className="inline-flex items-center gap-2.5 pl-[.28em] text-xs uppercase tracking-[.28em] text-muted-foreground before:h-px before:w-7 before:bg-border after:h-px after:w-7 after:bg-border">
        Barra · Noche
      </span>
      <h1 className="mb-3 mt-4 w-full text-balance font-display text-[clamp(1.75rem,calc((100vw_-_2.5rem)/10.5),4.5rem)] [overflow-wrap:anywhere] font-extrabold uppercase leading-[.95] [text-shadow:0_0_18px_rgba(63,140,255,.55),0_0_42px_rgba(25,224,168,.25)]">
        {title.map((line) => (
          <span key={line} className="block">{line}</span>
        ))}
      </h1>
      <p className="text-muted-foreground">{subtitle}</p>
      <div className="mt-[18px] flex justify-center gap-2" aria-hidden="true">
        {DOTS.map((c) => (
          <i key={c} className="size-2 rounded-full" style={{ background: `var(--${c})`, boxShadow: `0 0 10px var(--${c})` }} />
        ))}
      </div>
    </header>
  );
}
