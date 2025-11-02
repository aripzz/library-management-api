// src/users/users.service.ts
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Parameter data: { email: string, password: string, role: string }
  async create(data: any): Promise<User[]> { 
    // Walaupun QueryFailedExceptionFilter (Jawaban 9) menangani duplicate,
    // pengecekan ini dapat memberikan feedback yang lebih cepat.
    const existingUser = await this.findOneByEmail(data.email);
    if (existingUser) {
        throw new ConflictException('User with this email already exists');
    }
    const userToSave = this.usersRepository.create(data);
    const savedUser = await this.usersRepository.save(userToSave);
    return savedUser;
  }

  // Menggunakan tipe kembalian 'User | null' untuk konsistensi dengan TypeORM (sesuai Jawaban 9)
  async findOneByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }
  
  async findOneById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found.`);
    }
    return user;
  }
}