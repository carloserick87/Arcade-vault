import { getGames, getLeaderboard } from "@/app/data/games";
import { HallOfFame } from "@/components/hall-of-fame";

export default async function SalonPage() {
  const games = await getGames();
  const entries = await Promise.all(games.map(async (g) => [g.id, await getLeaderboard(g.id, 12)] as const));
  return <HallOfFame games={games} boards={Object.fromEntries(entries)} />;
}
