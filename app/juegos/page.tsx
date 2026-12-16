import { CATS, getGames } from "@/app/data/games";
import { Library } from "@/components/library";

export default async function Biblioteca() {
  const games = await getGames();
  return <Library games={games} cats={CATS} />;
}
