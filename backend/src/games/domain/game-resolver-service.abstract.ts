import { Game } from './game';
import { GameSyncService } from './game-sync-service.abstract';

export abstract class GameResolverService {
  abstract getById(id: string): Promise<Game | null>;
  abstract find(): Promise<Game[]>;
  abstract sync(): Promise<Game[]>;
  abstract addSyncService(service: GameSyncService): void;
}
