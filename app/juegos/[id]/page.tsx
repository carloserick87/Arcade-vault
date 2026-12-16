import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getGame, getGameIds, getLeaderboard } from "@/app/data/games";
import { GameDetail, GameDetailSkeleton } from "@/components/game-detail";

export async function generateStaticParams() {
  const ids = await getGameIds();
  return ids.map((id) => ({ id }));
}

// `params` se lee dentro de <Suspense> para no atar el App Shell a una URL
// (Instant Navigations de Next 16.3+); generateStaticParams no basta.
export default function GameDetailPage({ params }: PageProps<"/juegos/[id]">) {
  return (
    <Suspense fallback={<GameDetailSkeleton />}>
      <GameDetailContent params={params} />
    </Suspense>
  );
}

async function GameDetailContent({ params }: { params: PageProps<"/juegos/[id]">["params"] }) {
  const { id } = await params;
  const game = await getGame(id);
  if (!game) notFound();
  const scores = await getLeaderboard(id, 10);
  return <GameDetail game={game} scores={scores} />;
}
