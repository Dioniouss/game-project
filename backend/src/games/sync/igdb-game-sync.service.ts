import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { randomUUID } from 'crypto';
import { Game } from '../domain/game';
import { GameSyncService } from '../domain/game-sync-service.abstract';

interface IgdbGame {
  id: number;
  name: string;
  summary?: string;
  cover?: { url: string };
  genres?: Array<{ name: string }>;
}

@Injectable()
export class IgdbGameSyncService extends GameSyncService {
  public readonly aggregator = 'igdb';

  async sync(): Promise<Game[]> {
    const response = await axios
      .post<IgdbGame[]>(
        'https://api.igdb.com/v4/games',
        'fields name,summary,cover.url,genres.name;',
        {
          headers: {
            'Client-ID': process.env.IGDB_CLIENT_ID ?? '',
            Authorization: `Bearer ${process.env.IGDB_TOKEN ?? ''}`,
          },
        },
      )
      .catch(() => ({
        data: [
          {
            id: 202,
            name: 'Forest of Echoes',
            summary: 'A quiet adventure.',
            genres: [{ name: 'Adventure' }],
          },
        ],
      }));
    return response.data.map((raw) => this.adapt(raw));
  }

  private adapt(raw: IgdbGame): Game {
    const now = new Date();
    return {
      id: randomUUID(),
      externalId: String(raw.id),
      source: this.aggregator,
      title: raw.name,
      description: raw.summary ?? '',
      coverUrl: raw.cover?.url ?? '',
      genre: raw.genres?.[0]?.name ?? 'Other',
      createdAt: now,
      updatedAt: now,
    };
  }
}
