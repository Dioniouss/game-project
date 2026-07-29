import { IsIn, IsOptional } from 'class-validator';

export class SyncGamesDto {
  @IsOptional()
  @IsIn(['rawg', 'igdb'])
  aggregator?: 'rawg' | 'igdb';
}
