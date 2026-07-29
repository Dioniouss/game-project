import { Injectable } from '@nestjs/common';
import { Game } from '../domain/game';
import { Repository } from '../domain/repository.abstract';

@Injectable()
export class InMemoryGameRepository extends Repository<Game> {
  private readonly games = new Map<string, Game>();

  constructor() {
    super();
    const now = new Date();
    const demo: Game = {
      id: '00000000-0000-4000-8000-000000000001',
      title: 'Starter Quest',
      description: 'A local demo game, available before the first synchronization.',
      coverUrl: '',
      genre: 'RPG',
      source: 'local',
      externalId: 'demo-game-1',
      createdAt: now,
      updatedAt: now,
    };
    this.games.set(demo.id, demo);
  }

  async find(): Promise<Game[]> {
    return [...this.games.values()];
  }
  async findById(id: string): Promise<Game | null> {
    return this.games.get(id) ?? null;
  }
  async upsert(game: Game): Promise<Game> {
    this.games.set(game.id, game);
    return game;
  }
}
