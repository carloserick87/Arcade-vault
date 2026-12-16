import { getGames } from "@/app/data/games";
import { Landing } from "@/components/home/landing";

export default async function Home() {
  const games = await getGames();
  return <Landing games={games.slice(0, 6)} />;
}
