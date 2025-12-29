import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

// 1. Define the Profile Schema
export const CreateProfileSchema = z.object({
  level: z.number().positive(),
  rank: z.enum(['Novice', 'Recruit', 'Hunter', 'Warrior', 'Ghost']),
});

// 2. Define the User Schema (Nesting the Profile Schema directly)
export const CreateUserSchema = z.object({
  username: z.string().min(3).max(20), // Added some basic validation
  profile: CreateProfileSchema, // USE THE SCHEMA HERE, not the Type
});

// 3. Create the DTOs for NestJS
export class CreateProfileDto extends createZodDto(CreateProfileSchema) {}
export class CreateUserDto extends createZodDto(CreateUserSchema) {}

// 4. (Optional) Extract Types if you need them elsewhere
export type CreateProfile = z.infer<typeof CreateProfileSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
