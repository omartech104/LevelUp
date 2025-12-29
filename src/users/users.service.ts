import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/createUser.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // CREATE: Saves User and Profile (Auto-links them via cascade)
  async create(dto: CreateUserDto) {
    const newUser = this.userRepo.create(dto);
    return await this.userRepo.save(newUser);
  }

  // FIND ALL: Returns everything for the list
  async findAll() {
    return await this.userRepo.find({ relations: ['profile'] });
  }

  // SEARCH BY USERNAME: The new logic you requested
  async findByUsername(username: string) {
    const user = await this.userRepo.findOne({
      where: { username: username },
      relations: ['profile'], // Joins the 1:1 profile data
    });

    if (!user) {
      throw new NotFoundException(`User with name ${username} not found`);
    }
    return user;
  }
}
