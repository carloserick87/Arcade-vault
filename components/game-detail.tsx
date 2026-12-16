import Link from "next/link";
import type { Game, ScoreRow } from "@/app/data/games";
import { Leaderboard } from "@/components/leaderboard";

export function GameDetail({ game, scores }: { game: Game; scores: ScoreRow[] }) {
  return (
    <div className="av-detail fade-in">
      <div>
        <div className="detail-cover">
          <div className={"cover-bg " + game.cover}></div>
        </div>
        <div className="detail-info mt-5">
          <div className="detail-tags">
            <span>{game.cat}</span>
            <span>1 JUGADOR</span>
            <span>TECLADO / TÁCTIL</span>
            <span>RETRO 1985</span>
          </div>
          <h2 className="neon-cyan">{game.title}</h2>
          <p>{game.long}</p>
          <div className="stat-strip">
            <div>
              <div className="l">Partidas</div>
              <div className="v">{game.plays}</div>
            </div>
            <div>
              <div className="l">Mejor global</div>
              <div className="v text-magenta [text-shadow:0_0_6px_rgba(255,0,110,0.5)]">
                {game.best.toLocaleString("es-ES")}
              </div>
            </div>
            <div>
              <div className="l">Dificultad</div>
              <div className="v text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.5)]">★ ★ ★ ☆ ☆</div>
            </div>
          </div>
          <div className="detail-actions">
            <Link href={`/juegos/${game.id}/jugar`} className="btn xl pulse">
              ▶  JUGAR AHORA
            </Link>
            <Link href="/juegos" className="btn ghost lg">
              VOLVER AL VAULT
            </Link>
          </div>
        </div>
      </div>

      <aside>
        <Leaderboard rows={scores} />
      </aside>
    </div>
  );
}

/** Esqueleto con la misma forma que el detalle, para el fallback de Suspense. */
export function GameDetailSkeleton() {
  return (
    <div className="av-detail" aria-busy="true">
      <div>
        <div className="detail-cover animate-pulse"></div>
        <div className="detail-info mt-5">
          <div className="h-6 w-2/3 animate-pulse bg-bg-3"></div>
          <div className="mt-4 h-16 animate-pulse bg-bg-3"></div>
        </div>
      </div>
      <aside>
        <div className="leaderboard">
          <h3>MEJORES PUNTUACIONES</h3>
          <div className="h-[420px] animate-pulse bg-bg-3/50"></div>
        </div>
      </aside>
    </div>
  );
}
