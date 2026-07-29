import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { randomUUID } from 'crypto';
import { Game } from '../domain/game';
import { GameSyncService } from '../domain/game-sync-service.abstract';

interface RawgGame {
  id: number;
  name: string;
  background_image?: string;
  genres: Array<{ name: string }>;
}

@Injectable()
export class RawgGameSyncService extends GameSyncService {
  public readonly aggregator = 'rawg';

  async sync(): Promise<Game[]> {
    const response = await axios
      .get<{ results: RawgGame[] }>('https://rawg.example.test/games')
      .catch(() => ({
        data: { results: [{ id: 101, name: 'Nebula Run', genres: [{ name: 'Action' }] }] },
      }));
    return response.data.results.map((raw) => this.adapt(raw));
  }

  private adapt(raw: RawgGame): Game {
    const now = new Date();
    return {
      id: randomUUID(),
      externalId: String(raw.id),
      source: this.aggregator,
      title: raw.name,
      description: 'Imported from RAWG.',
      coverUrl: raw.background_image ?? '',
      genre: raw.genres[0]?.name ?? 'Other',
      createdAt: now,
      updatedAt: now,
    };
  }
}
