import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getGames, startGame, syncGames } from '../api/games';
import { GameCard } from '../components/GameCard';
import { useComponents } from '../components/ComponentsContext';

export function Catalog() {
  const { Button } = useComponents();
  const queryClient = useQueryClient();
  const { data = [], isLoading } = useQuery({ queryKey: ['games'], queryFn: getGames });
  const sync = useMutation({
    mutationFn: syncGames,
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ['games'] }),
  });
  return (
    <main className="mx-auto max-w-4xl p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Game catalog</h1>
        <Button disabled={sync.isPending} onClick={() => sync.mutate()}>
          {sync.isPending ? 'Syncing…' : 'Sync catalog'}
        </Button>
      </div>
      {isLoading ? (
        <p>Loading…</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {data.map((game) => (
            <GameCard key={game.id} game={game} onStart={(id) => void startGame(id)} />
          ))}
        </div>
      )}
    </main>
  );
}