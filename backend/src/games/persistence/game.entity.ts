import { Column, CreateDateColumn, Entity, Index, PrimaryColumn, UpdateDateColumn } from 'typeorm';

@Entity('games')
@Index(['source', 'externalId'], { unique: true })
export class GameEntity {
  @PrimaryColumn('uuid') id!: string;
  @Column() title!: string;
  @Column({ type: 'text' }) description!: string;
  @Column() coverUrl!: string;
  @Column() genre!: string;
  @Column() source!: string;
  @Column() externalId!: string;
  @Column({ type: 'timestamptz', nullable: true }) launchedAt?: Date;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}
