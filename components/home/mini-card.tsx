import Link from "next/link";
import type { Game } from "@/app/data/games";

/** Tarjeta compacta del rail "JUEGOS DISPONIBLES AHORA"; enlaza al detalle del juego. */
export function MiniCard({ game }: { game: Game }) {
  return (
    <Link
      href={`/juegos/${game.id}`}
      className="block border border-line bg-bg-2 transition-[transform,border-color] duration-180 ease-in-out hover:-translate-y-1 hover:border-cyan"
    >
      <div className="relative aspect-square overflow-hidden">
        <div className={"cover-bg " + game.cover}></div>
      </div>
      <div className="px-3 py-2.5">
        <div className="font-pixel text-[10px] tracking-[0.06em] text-ink">{game.title}</div>
        <div className="mt-1 font-mono text-[10px] tracking-[0.14em] text-ink-faint">{game.cat}</div>
      </div>
    </Link>
  );
}
