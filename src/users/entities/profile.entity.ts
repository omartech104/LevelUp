// src/users/entities/profile.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('gamer_profiles') // Optional: naming the table explicitly
export class GamerProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  level: number;

  @Column({
    type: 'varchar',
    // This matches your Zod enum option
    default: 'Novice',
  })
  rank: string;

  // Bi-directional link: Allows you to find the User from the Profile
  @OneToOne(() => User, (user) => user.profile)
  user: User;
}
