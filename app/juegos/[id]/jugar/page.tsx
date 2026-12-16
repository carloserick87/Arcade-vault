import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getGame, getGameIds } from "@/app/data/games";
import { GamePlayer, GamePlayerSkeleton } from "@/components/game-player";

export async function generateStaticParams() {
  const ids = await getGameIds();
  return ids.map((id) => ({ id }));
}

// `params` se lee dentro de <Suspense> (Instant Navigations), igual que en /juegos/[id].
export default function GamePlayerPage({ params }: PageProps<"/juegos/[id]/jugar">) {
  return (
    <Suspense fallback={<GamePlayerSkeleton />}>
      <GamePlayerContent params={params} />
    </Suspense>
  );
}

async function GamePlayerContent({ params }: { params: PageProps<"/juegos/[id]/jugar">["params"] }) {
  const { id } = await params;
  const game = await getGame(id);
  if (!game) notFound();
  return <GamePlayer game={game} />;
}
