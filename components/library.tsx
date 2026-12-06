"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Game, GameCategory } from "@/app/data/games";
import { GameCard } from "@/components/game-card";

type Props = { games: Game[]; cats: ("TODOS" | GameCategory)[] };

export function Library({ games, cats }: Props) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"TODOS" | GameCategory>("TODOS");

  const filtered = useMemo(
    () => games.filter((g) => (cat === "TODOS" || g.cat === cat) && g.title.toLowerCase().includes(q.toLowerCase())),
    [games, q, cat],
  );

  return (
    <div className="fade-in">
      <section className="av-hero">
        <h1 className="flicker">ARCADE VAULT</h1>
        <div className="sub">
          INSERTA UNA MONEDA PARA JUGAR <span className="blink">_</span>
        </div>
      </section>

      <div className="av-filters">
        <div className="av-search">
          <span className="ico">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar un juego por nombre…" />
        </div>
        <div className="av-chips">
          {cats.map((c) => (
            <button key={c} type="button" className={"chip" + (cat === c ? " active" : "")} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="av-grid">
        {filtered.map((g) => (
          <GameCard key={g.id} game={g} onSelect={(game) => router.push(`/juegos/${game.id}`)} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full p-20 text-center text-ink-faint">
            <div className="pixel mb-3 text-[14px] text-magenta">NO HAY RESULTADOS</div>
            <div>Intenta otra búsqueda o categoría.</div>
          </div>
        )}
      </div>
    </div>
  );
}
