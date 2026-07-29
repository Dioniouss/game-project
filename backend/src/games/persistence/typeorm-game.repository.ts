import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository as TypeOrmRepository } from 'typeorm';
import { Game } from '../domain/game';
import { Repository } from '../domain/repository.abstract';
import { GameEntity } from './game.entity';

@Injectable()
export class TypeOrmGameRepository extends Repository<Game> {
  constructor(
    @InjectRepository(GameEntity) private readonly repository: TypeOrmRepository<GameEntity>,
  ) {
    super();
  }

  async find(): Promise<Game[]> {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }
  async findById(id: string): Promise<Game | null> {
    return this.repository.findOneBy({ id });
  }

  async upsert(game: Game): Promise<Game> {
    const existing = await this.repository.findOneBy({
      source: game.source,
      externalId: game.externalId,
    });
    return this.repository.save({
      ...game,
      id: existing?.id ?? game.id,
      createdAt: existing?.createdAt ?? game.createdAt,
    });
  }
}
