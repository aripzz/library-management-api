import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from './book.entity';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class BooksService {
  private readonly GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';
  constructor(
    @InjectRepository(Book)
    private booksRepository: Repository<Book>,
    private readonly httpService: HttpService,
  ) {}

  // =================================================================
  // METHOD BARU: Fetch Data dari Google Books
  // =================================================================
  async fetchDataFromGoogle(isbn: string): Promise<any> {
    const query = `isbn:${isbn}`;
    try {
      const response = await firstValueFrom(
        this.httpService.get(this.GOOGLE_BOOKS_API, {
          params: { q: query } // Parameter pencarian berdasarkan ISBN
        }),
      );

      if (response.data.items && response.data.items.length > 0) {
        const bookData = response.data.items[0].volumeInfo;
        
        // Mengembalikan data yang relevan
        return {
          title: bookData.title,
          description: bookData.description,
          pageCount: bookData.pageCount,
          publishedDate: bookData.publishedDate,
          thumbnail: bookData.imageLinks?.thumbnail, 
          externalAuthors: bookData.authors || [], 
        };
      }
      
      return null; // Tidak ditemukan di Google Books
    } catch (error) {
      console.error('Error fetching data from Google Books:', error.message);
      // Mengabaikan error koneksi agar proses create tetap berjalan
      return null; 
    }
  }

  // CREATE (tanpa DTO)
  async create(data: any): Promise<Book[]> {
    const book = this.booksRepository.create(data);
    return this.booksRepository.save(book);
  }

  // READ ALL (tanpa DTO, akan dimodifikasi dengan Paging di Jawaban 7)
  async findAll(): Promise<Book[]> {
    // Kita tambahkan relasi di sini agar data lebih informatif (akan dimodifikasi di Jawaban 7)
    return this.booksRepository.find({ relations: ['author'] }); 
  }

  // READ ONE
  async findOne(id: string): Promise<Book> {
    const book = await this.booksRepository.findOne({ where: { id }, relations: ['author'] });
    if (!book) {
      throw new NotFoundException(`Book with ID "${id}" not found.`);
    }
    return book;
  }

  // UPDATE (tanpa DTO)
  async update(id: string, data: any): Promise<Book> {
    const book = await this.findOne(id); // Memastikan buku ada
    this.booksRepository.merge(book, data);
    return this.booksRepository.save(book);
  }

  // DELETE
  async remove(id: string): Promise<void> {
    const result = await this.booksRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Book with ID "${id}" not found.`);
    }
  }


}