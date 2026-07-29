import { Game } from './game';

export abstract class GameSyncService {
  public abstract readonly aggregator: string;

  abstract sync(): Promise<Game[]>;
}
