export interface Game {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
  genre: string;
  source: string;
  externalId: string;
  launchedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
