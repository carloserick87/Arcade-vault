type KickerColor = "cyan" | "magenta" | "yellow" | "green";

/** Cabecera de sección del home: kicker `// NN`, título y regla degradada. */
export function SectionHead({ kicker, color, title }: { kicker: string; color: KickerColor; title: string }) {
  return (
    <div className="mb-9 flex items-center gap-4.5">
      <div className={`pixel neon-${color} text-[11px] tracking-[0.22em]`}>{kicker}</div>
      <h2 className="m-0 font-pixel text-[clamp(18px,2.8vw,28px)] tracking-[0.06em] text-ink">{title}</h2>
      <div className="h-px flex-1 bg-[linear-gradient(90deg,var(--line),transparent)]"></div>
    </div>
  );
}
