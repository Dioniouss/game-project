import { Game } from '../types/game';
import { useComponents } from './ComponentsContext';

export function GameCard({ game, onStart }: { game: Game; onStart: (id: string) => void }) {
  const { Button } = useComponents();
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-2 text-xs font-semibold uppercase text-slate-500">
        {game.genre} · {game.source}
      </div>
      <h2 className="text-xl font-bold">{game.title}</h2>
      <p className="my-3 text-slate-600">{game.description}</p>
      <Button onClick={() => onStart(game.id)}>Start game</Button>
    </article>
  );
}
