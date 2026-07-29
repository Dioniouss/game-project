import { Injectable } from '@nestjs/common';
import { Game } from '../domain/game';
import { GameResolverService } from '../domain/game-resolver-service.abstract';
import { GameSyncService } from '../domain/game-sync-service.abstract';
import { TypeOrmGameRepository } from '../persistence/typeorm-game.repository';

@Injectable()
export class DefaultGameResolverService extends GameResolverService {
  private readonly syncServices: GameSyncService[] = [];
  constructor(private readonly repository: TypeOrmGameRepository) {
    super();
  }
  addSyncService(service: GameSyncService): void {
    this.syncServices.push(service);
  }
  getById(id: string): Promise<Game | null> {
    return this.repository.findById(id);
  }
  find(): Promise<Game[]> {
    return this.repository.find();
  }
  async sync(): Promise<Game[]> {
    const games = (await Promise.all(this.syncServices.map((service) => service.sync()))).flat();
    return Promise.all(games.map((game) => this.repository.upsert(game)));
  }
}
