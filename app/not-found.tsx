import Link from "next/link";

export default function NotFound() {
  return (
    <div className="fade-in flex flex-col items-center px-4 py-24 text-center">
      <div className="pixel neon-magenta flicker text-[clamp(48px,12vw,120px)]">404</div>
      <div className="pixel neon-yellow mt-6 text-[clamp(12px,2vw,18px)]">
        NIVEL NO ENCONTRADO <span className="animate-[blink_1.2s_steps(1,end)_infinite]">_</span>
      </div>
      <p className="mt-6 max-w-md font-mono text-[13px] tracking-[0.06em] text-ink-dim">
        Este cartucho no existe en el vault. Puede que haya sido retirado o que la dirección esté mal escrita.
      </p>
      <Link href="/" className="btn lg mt-10">
        VOLVER AL VAULT
      </Link>
      <div className="pixel mt-12 text-[9px] tracking-[0.18em] text-ink-faint">CONTINUE? · INSERTA UNA MONEDA</div>
    </div>
  );
}
