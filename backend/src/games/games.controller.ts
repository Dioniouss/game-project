import { Controller, Get, NotFoundException, Param, Post, Query } from '@nestjs/common';
import { SyncGamesDto } from './dto/sync-games.dto';
import { DefaultGameResolverService } from './services/default-game-resolver.service';

@Controller('games')
export class GamesController {
  constructor(private readonly resolver: DefaultGameResolverService) {}
  @Get() find() {
    return this.resolver.find();
  }
  @Get(':id') async getById(@Param('id') id: string) {
    const game = await this.resolver.getById(id);
    if (!game) throw new NotFoundException('Game not found');
    return game;
  }
  @Post(':id/start') async start(@Param('id') id: string) {
    const game = await this.resolver.getById(id);
    if (!game) throw new NotFoundException('Game not found');
    return { gameId: id, status: 'started', startedAt: new Date() };
  }
  @Post('sync') sync(@Query() _query: SyncGamesDto) {
    return this.resolver.sync();
  }
}
