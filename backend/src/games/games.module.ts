import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GamesController } from './games.controller';
import { GameEntity } from './persistence/game.entity';
import { TypeOrmGameRepository } from './persistence/typeorm-game.repository';
import { DefaultGameResolverService } from './services/default-game-resolver.service';
import { IgdbGameSyncService } from './sync/igdb-game-sync.service';
import { RawgGameSyncService } from './sync/rawg-game-sync.service';

@Module({
  imports: [TypeOrmModule.forFeature([GameEntity])],
  controllers: [GamesController],
  providers: [
    TypeOrmGameRepository,
    DefaultGameResolverService,
    RawgGameSyncService,
    IgdbGameSyncService,
  ],
})
export class GamesModule implements OnModuleInit {
  constructor(
    private readonly resolver: DefaultGameResolverService,
    private readonly rawg: RawgGameSyncService,
    private readonly igdb: IgdbGameSyncService,
  ) {}
  onModuleInit() {
    this.resolver.addSyncService(this.rawg);
    this.resolver.addSyncService(this.igdb);
  }
}
