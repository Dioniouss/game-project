import 'dotenv/config';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GamesModule } from './games/games.module';
import { GameEntity } from './games/persistence/game.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT ?? 5432),
      username: process.env.DB_USER ?? 'games',
      password: process.env.DB_PASSWORD ?? 'games',
      database: process.env.DB_NAME ?? 'games',
      entities: [GameEntity],
      synchronize: true,
    }),
    GamesModule,
  ],
})
export class AppModule {}
