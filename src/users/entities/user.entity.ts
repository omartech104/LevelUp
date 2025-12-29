// src/users/entities/user.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { GamerProfile } from './profile.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  /**
   * One-to-One Relationship
   * cascade: true -> If you save a User with a Profile object,
   * TypeORM will automatically save the Profile too.
   */
  @OneToOne(() => GamerProfile, (profile) => profile.user, { cascade: true })
  @JoinColumn() // This decorator MUST be on the owner side
  profile: GamerProfile;
}
