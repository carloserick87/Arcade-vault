import Link from "next/link";
import type { Game } from "@/app/data/games";
import { FeatureIcon, FloatingSilhouettes, type FeatureIconKind } from "@/components/home/home-icons";
import { MiniCard } from "@/components/home/mini-card";
import { Reveal } from "@/components/home/reveal";
import { SectionHead } from "@/components/home/section-head";

// Landing (SPEC 02) traducida de references/templates/home-about/home.jsx.
// Ticker, top jugadores y stats son decorativos (textos fijos de la plantilla).

type Color = "cyan" | "magenta" | "yellow" | "green";
type Feature = { icon: FeatureIconKind; title: string; desc: string; color: Color };
type Stat = { n: string; u: string; s: string };
type TickRow = { player: string; game: string; score: number; ago: string; color: Color };
type TopPlayer = { rank: number; player: string; score: number };
type Faq = { q: string; a: string };

const FEATURES: Feature[] = [
  { icon: "GAMEPAD", title: "JUEGOS CLÁSICOS", desc: "Arkanoid, Tetris, Snake y muchos más. Los mejores arcades de todos los tiempos en un solo lugar.", color: "cyan" },
  { icon: "FREE", title: "100% GRATIS", desc: "Sin suscripciones, sin pagos ocultos. Todos los juegos disponibles de forma gratuita.", color: "yellow" },
  { icon: "TROPHY", title: "LADDER BOARDS", desc: "Compite con jugadores de todo el mundo. Escala el ranking y demuestra quién es el mejor.", color: "magenta" },
  { icon: "ROCKET", title: "SIEMPRE CRECIENDO", desc: "Agregamos nuevos juegos constantemente. Vuelve seguido, siempre habrá algo nuevo que jugar.", color: "green" },
];

const STATS: Stat[] = [
  { n: "12+", u: "JUEGOS", s: "Y CONTANDO" },
  { n: "MILES", u: "DE PARTIDAS", s: "JUGADAS CADA DÍA" },
  { n: "GLOBAL", u: "RANKING", s: "COMPITE CON EL MUNDO" },
];

const TICKS: TickRow[] = [
  { player: "NEONFOX", game: "Caída", score: 184220, ago: "hace 2 min", color: "magenta" },
  { player: "PX_KAI", game: "Glotón", score: 96400, ago: "hace 5 min", color: "yellow" },
  { player: "Z3R0COOL", game: "Invasores", score: 54190, ago: "hace 8 min", color: "green" },
  { player: "VAULT_07", game: "Rocas", score: 41200, ago: "hace 12 min", color: "cyan" },
  { player: "GLITCHA", game: "Bloque Buster", score: 28450, ago: "hace 18 min", color: "cyan" },
  { player: "ARKADYA", game: "Serpentina", score: 7820, ago: "hace 24 min", color: "green" },
  { player: "CYBER_LU", game: "Ranaria", score: 18900, ago: "hace 31 min", color: "yellow" },
];

const TOP: TopPlayer[] = [
  { rank: 1, player: "NEONFOX", score: 312840 },
  { rank: 2, player: "PX_KAI", score: 248110 },
  { rank: 3, player: "M00NRYU", score: 196720 },
  { rank: 4, player: "VAULT_07", score: 154300 },
  { rank: 5, player: "GLITCHA", score: 138900 },
];

const FAQS: Faq[] = [
  { q: "¿REALMENTE ES GRATIS?", a: 'Sí. Arcade Vault es un proyecto sin fines de lucro hecho por amor a los clásicos. No hay versión "premium" escondida.' },
  { q: "¿NECESITO CREAR CUENTA?", a: "No. Puedes jugar como invitado. Si quieres guardar tu puntuación y aparecer en el ranking, regístrate en 10 segundos." },
  { q: "¿CÓMO SOBREVIVEN SIN COBRAR?", a: "Es un proyecto comunitario. Si te gusta, compártelo. Esa es toda la moneda que aceptamos." },
];

const PLAN_PERKS = [
  "✔ Acceso a todos los juegos",
  "✔ Ranking global y salón de la fama",
  "✔ Sin anuncios entre partidas",
  "✔ Guarda tus puntuaciones",
  "✔ Nuevos juegos cada mes",
  "✔ Funciona en cualquier navegador",
];

// Clases estáticas por índice/variante (Tailwind necesita ver el literal completo).
const FEATURE_COLOR: Record<Color, string> = { cyan: "text-cyan", magenta: "text-magenta", yellow: "text-yellow", green: "text-green" };
const FEATURE_DELAY = ["delay-0", "delay-80", "delay-160", "delay-240"];
const TICK_DELAY = [
  "[animation-delay:0ms]",
  "[animation-delay:60ms]",
  "[animation-delay:120ms]",
  "[animation-delay:180ms]",
  "[animation-delay:240ms]",
  "[animation-delay:300ms]",
  "[animation-delay:360ms]",
];
const TOP_ROW = [
  "before:bg-[linear-gradient(90deg,rgba(255,207,58,0.14),transparent)]",
  "before:bg-[linear-gradient(90deg,rgba(199,208,224,0.10),transparent)]",
  "before:bg-[linear-gradient(90deg,rgba(217,122,58,0.10),transparent)]",
];
const TOP_ACCENT = ["text-gold [text-shadow:0_0_6px_rgba(255,207,58,0.6)]", "text-silver", "text-bronze"];
const FAQ_BORDER = ["border-l-cyan", "border-l-magenta", "border-l-yellow"];

const SECTION = "mx-auto my-20 max-w-[1320px] px-8";
const fmt = (n: number) => n.toLocaleString("es-ES");

export function Landing({ games }: { games: Game[] }) {
  return (
    <div className="fade-in relative motion-reduce:animate-none">
      {/* HERO */}
      <section className="relative flex min-h-[calc(100vh-60px)] items-center justify-center overflow-hidden px-8 pt-20 pb-15">
        <FloatingSilhouettes />
        <div className="relative z-3 max-w-[1100px] text-center">
          <div className="pixel neon-yellow mb-6 text-[11px] tracking-[0.24em]">
            ▸ INSERTA UNA MONEDA<span className="blink">_</span>
          </div>
          <h1 className="m-0 flex flex-col gap-2 font-pixel text-[clamp(32px,7vw,88px)] leading-[1.05] tracking-[0.04em]">
            <span className="text-white [text-shadow:0_0_14px_rgba(255,255,255,0.4)]">EL ARCADE</span>
            <span className="bg-[linear-gradient(180deg,var(--cyan),#4dd0e1)] bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(0,245,255,0.45)]">
              CLÁSICO ESTÁ
            </span>
            <span className="bg-[linear-gradient(180deg,var(--magenta),#ff6b9e)] bg-clip-text text-transparent drop-shadow-[0_0_14px_rgba(255,0,110,0.45)]">
              DE VUELTA
            </span>
          </h1>
          <p className="mx-auto mt-7 mb-9 max-w-[640px] text-[15px] leading-[1.7] tracking-[0.04em] text-ink-dim">
            Juega los mejores clásicos directamente en tu navegador.
            <br />
            Sin descargas. Sin costo. Solo diversión.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/juegos" className="btn xl pulse motion-reduce:animate-none">
              ▶ EXPLORAR JUEGOS
            </Link>
            <Link href="/acceso" className="btn xl magenta">
              ✦ CREAR CUENTA
            </Link>
          </div>
          <div
            className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-pixel text-[9px] tracking-[0.2em] text-ink-faint"
            aria-hidden="true"
          >
            <span>DESLIZA</span>
            <span className="animate-scroll-hint text-cyan motion-reduce:animate-none">▼</span>
          </div>
        </div>
      </section>

      {/* WHY */}
      <Reveal className={SECTION}>
        <SectionHead kicker="// 01" color="magenta" title="¿POR QUÉ ARCADE VAULT?" />
        <div className="grid grid-cols-[repeat(4,1fr)] gap-4.5 max-[980px]:grid-cols-[repeat(2,1fr)] max-[520px]:grid-cols-[1fr]">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={`relative flex flex-col gap-3.5 border border-line bg-[linear-gradient(180deg,var(--bg-2),var(--bg-3))] px-5 py-6 transition-[transform,box-shadow,border-color] duration-220 ease-[ease] hover:-translate-y-1.5 hover:border-current hover:shadow-[0_18px_40px_-16px_currentColor,0_0_0_1px_currentColor] ${FEATURE_COLOR[f.color]} ${FEATURE_DELAY[i]}`}
            >
              <FeatureIcon kind={f.icon} />
              <div className="pixel text-[12px] tracking-widest text-current [text-shadow:0_0_8px_currentColor]">{f.title}</div>
              <div className="text-[13px] leading-[1.6] text-ink-dim">{f.desc}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* GAMES PREVIEW */}
      <Reveal className={SECTION}>
        <SectionHead kicker="// 02" color="cyan" title="JUEGOS DISPONIBLES AHORA" />
        <div className="grid grid-cols-6 gap-4 max-[1100px]:grid-cols-[repeat(3,1fr)] max-[600px]:grid-cols-[repeat(2,1fr)]">
          {games.map((g) => (
            <MiniCard key={g.id} game={g} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link href="/juegos" className="btn lg">
            VER TODOS LOS JUEGOS →
          </Link>
        </div>
      </Reveal>

      {/* STATS */}
      <Reveal className="relative overflow-hidden border-y border-line bg-[linear-gradient(180deg,#06060a,#0c0c14)] px-8 py-15 before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(80%_60%_at_50%_50%,rgba(245,255,0,0.06),transparent_70%)]">
        <div className="relative mx-auto grid max-w-[1200px] grid-cols-[repeat(3,1fr)] gap-8 max-[720px]:grid-cols-[1fr]">
          {STATS.map((st) => (
            <div
              key={st.u}
              className="border-l border-line p-5 text-center first:border-l-0 max-[720px]:border-t max-[720px]:border-l-0 max-[720px]:first:border-t-0"
            >
              <div className="neon-yellow font-pixel text-[clamp(32px,5vw,56px)] tracking-[0.04em]">{st.n}</div>
              <div className="pixel mt-2.5 text-[13px] tracking-[0.18em] text-ink">{st.u}</div>
              <div className="mt-2 font-mono text-[11px] tracking-[0.16em] text-ink-faint uppercase">{st.s}</div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* ACTIVIDAD */}
      <Reveal className={SECTION}>
        <SectionHead kicker="// 03" color="yellow" title="ACTIVIDAD EN VIVO" />
        <div className="grid grid-cols-[1.2fr_1fr] gap-4.5 max-[900px]:grid-cols-[1fr]">
          <div className="border border-line bg-bg-2">
            <CardHead title="▸ ÚLTIMAS PUNTUACIONES" />
            <div className="max-h-[360px] overflow-hidden py-1.5">
              {TICKS.map((r, i) => (
                <div
                  key={r.player}
                  className={`grid animate-tick-in grid-cols-[1fr_auto_auto_auto] items-center gap-3 border-b border-line-2 px-4.5 py-2.75 font-mono text-[13px] opacity-0 max-[520px]:grid-cols-[1fr_auto] max-[520px]:gap-y-1 motion-reduce:animate-none motion-reduce:opacity-100 ${TICK_DELAY[i]}`}
                >
                  <span className={`neon-${r.color} font-pixel text-[10px] tracking-[0.06em]`}>{r.player}</span>
                  <span className="text-[12px] text-ink-dim max-[520px]:col-span-full">▸ {r.game}</span>
                  <span className="font-pixel text-[11px] text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.5)]">+{fmt(r.score)}</span>
                  <span className="text-[11px] tracking-[0.08em] text-ink-faint max-[520px]:col-span-full">{r.ago}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-line bg-bg-2">
            <CardHead title="▸ TOP JUGADORES · HOY">
              <Link
                href="/salon"
                className="border border-line bg-transparent px-2.5 py-1.5 font-pixel text-[9px] tracking-[0.14em] text-ink-dim hover:border-magenta hover:text-magenta hover:shadow-[0_0_8px_rgba(255,0,110,0.35)]"
              >
                VER SALÓN →
              </Link>
            </CardHead>
            <div className="flex flex-col gap-2.5 px-4.5 pt-2.5 pb-4.5">
              {TOP.map((r, i) => (
                <div
                  key={r.player}
                  className={`relative grid grid-cols-[36px_1fr_auto_auto] items-center gap-2.5 py-2 font-mono before:pointer-events-none before:absolute before:inset-y-0 before:right-0 before:left-9 before:z-0 ${TOP_ROW[i] ?? "before:bg-[linear-gradient(90deg,rgba(0,245,255,0.06),transparent)]"}`}
                >
                  <span className={`relative z-1 font-pixel text-[10px] ${TOP_ACCENT[i] ?? "text-ink-faint"}`}>
                    #{String(r.rank).padStart(2, "0")}
                  </span>
                  <span className="relative z-1 font-pixel text-[11px] tracking-[0.06em] text-ink">{r.player}</span>
                  <span
                    className={`relative z-1 font-pixel text-[11px] ${TOP_ACCENT[i] ?? "text-cyan [text-shadow:0_0_6px_rgba(0,245,255,0.4)]"}`}
                  >
                    {fmt(r.score)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* PRECIOS */}
      <Reveal className={SECTION}>
        <SectionHead kicker="// 04" color="green" title="PRECIOS" />
        <div className="grid grid-cols-[1fr_1fr] items-stretch gap-6 max-[900px]:grid-cols-[1fr]">
          <div className="relative flex flex-col gap-3.5 border border-green bg-[linear-gradient(180deg,var(--bg-2),#0a0e16)] px-7 py-8 shadow-[0_0_28px_rgba(0,255,136,0.18),inset_0_0_14px_rgba(0,255,136,0.08)] before:pointer-events-none before:absolute before:inset-1 before:border before:border-dashed before:border-[rgba(0,255,136,0.3)]">
            <div className="pixel text-[9px] tracking-[0.22em] text-ink-dim">PLAN ÚNICO</div>
            <div className="pixel text-[16px] tracking-[0.08em] text-green [text-shadow:0_0_10px_rgba(0,255,136,0.5)]">JUGADOR VAULT</div>
            <div className="mt-1.5 flex items-baseline gap-2.5">
              <span className="bg-[linear-gradient(180deg,#fff,var(--green))] bg-clip-text font-pixel text-[64px] tracking-[0.02em] text-transparent drop-shadow-[0_0_12px_rgba(0,255,136,0.5)]">
                $0
              </span>
              <span className="font-pixel text-[11px] tracking-[0.16em] text-ink-dim">/ SIEMPRE</span>
            </div>
            <div className="font-pixel text-[9px] tracking-[0.18em] text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.45)]">
              SIN TRUCOS · SIN LETRA PEQUEÑA
            </div>
            <ul className="mt-2.5 mb-1 flex list-none flex-col gap-2 p-0">
              {PLAN_PERKS.map((p) => (
                <li key={p} className="font-mono text-[13px] tracking-[0.02em] text-ink first-letter:text-green">
                  {p}
                </li>
              ))}
            </ul>
            <Link href="/acceso" className="btn xl pulse w-full motion-reduce:animate-none">
              EMPEZAR GRATIS →
            </Link>
            <div className="mt-1 text-center font-mono text-[11px] tracking-widest text-ink-faint">
              No pedimos tarjeta. Nunca lo haremos.
            </div>
            <div className="pixel absolute -top-4.5 -right-4.5 z-3 rotate-14 border-2 border-magenta bg-[rgba(10,10,15,0.85)] px-4.5 py-2.5 text-center text-[13px] leading-[1.15] tracking-[0.16em] text-magenta shadow-[0_0_14px_rgba(255,0,110,0.35),inset_0_0_8px_rgba(255,0,110,0.2)] [text-shadow:0_0_8px_rgba(255,0,110,0.6)]">
              FREE
              <br />
              PLAY
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3.5">
            {FAQS.map((f, i) => (
              <div key={f.q} className={`border border-l-3 border-line bg-bg-2 px-5 py-4.5 ${FAQ_BORDER[i]}`}>
                <div className="pixel mb-2 text-[10px] tracking-[0.12em] text-ink">{f.q}</div>
                <div className="font-mono text-[13px] leading-[1.6] text-ink-dim">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* CTA FINAL */}
      <Reveal className="relative mx-auto max-w-[900px] px-8 pt-25 pb-30 text-center before:absolute before:top-7.5 before:left-1/2 before:h-px before:w-[60%] before:-translate-x-1/2 before:bg-[linear-gradient(90deg,transparent,var(--cyan),transparent)] before:opacity-50 after:absolute after:bottom-7.5 after:left-1/2 after:h-px after:w-[60%] after:-translate-x-1/2 after:bg-[linear-gradient(90deg,transparent,var(--cyan),transparent)] after:opacity-50">
        <h2 className="pixel m-0 mb-9 bg-[linear-gradient(180deg,#fff,var(--yellow))] bg-clip-text text-[clamp(22px,4vw,40px)] tracking-[0.08em] text-transparent drop-shadow-[0_0_12px_rgba(245,255,0,0.4)]">
          ¿LISTO PARA JUGAR?
        </h2>
        <Link href="/juegos" className="btn xl pulse motion-reduce:animate-none">
          INSERTAR MONEDA →
        </Link>
        <div className="mt-7 text-[13px] tracking-[0.06em] text-ink-dim">Gratis. Sin registro obligatorio. Empieza en segundos.</div>
      </Reveal>
    </div>
  );
}

/** Cabecera de las tarjetas de actividad. Título siempre cian: en la plantilla `.ac-title` gana a `neon-magenta`. */
function CardHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-2.5 border-b border-line px-3.5 py-3">
      <div className="pixel min-w-0 flex-auto truncate text-[10px] tracking-widest text-cyan [text-shadow:0_0_8px_rgba(0,245,255,0.5)]">
        {title}
      </div>
      {children}
    </div>
  );
}
