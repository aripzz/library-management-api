import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Author } from './author.entity';

@Injectable()
export class AuthorsService {
  constructor(
    @InjectRepository(Author)
    private authorsRepository: Repository<Author>,
  ) {}

  // CREATE (tanpa DTO)
  async create(data: any): Promise<Author[]> {
    const author = this.authorsRepository.create(data);
    return this.authorsRepository.save(author);
  }

  // READ ALL (tanpa Paging)
  async findAll(): Promise<Author[]> {
    return this.authorsRepository.find();
  }

  // READ ONE
  async findOne(id: string): Promise<Author> {
    const author = await this.authorsRepository.findOne({ where: { id } });
    if (!author) {
      throw new NotFoundException(`Author with ID "${id}" not found.`);
    }
    return author;
  }
}