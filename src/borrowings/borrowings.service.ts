// src/borrowings/borrowings.service.ts
import { Injectable, BadRequestException, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Borrowing } from './borrowing.entity';
import { BooksService } from '../books/books.service';
import { UsersService } from '../users/users.service';
import { Book } from '../books/book.entity';

@Injectable()
export class BorrowingsService {
  constructor(
    @InjectRepository(Borrowing)
    private borrowingsRepository: Repository<Borrowing>,
    private booksService: BooksService,
    private usersService: UsersService,
    private dataSource: DataSource, // Inject DataSource untuk Transaction
  ) {}

  // =============================================================
  // OPERATION: BORROW BOOK (Transaction)
  // data: { bookId: string, userId: string }
  // =============================================================
  async borrowBook(data: any): Promise<Borrowing> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const { bookId, userId } = data;
      const book = await this.booksService.findOne(bookId);
      await this.usersService.findOneById(userId); // Pastikan user ada

      if (book.stock <= 0 || !book.isAvailable) {
        throw new BadRequestException('Book is currently out of stock or unavailable.');
      }
      
      const existingBorrowing = await this.borrowingsRepository.findOne({
          where: { userId, bookId, isReturned: false },
      });
      if (existingBorrowing) {
          throw new BadRequestException('User has an active borrowing record for this book.');
      }

      // 1. Kurangi stok buku
      // Menggunakan query builder dalam transaction manager untuk atomicity
      await queryRunner.manager.decrement(Book, { id: bookId }, 'stock', 1);
      
      // 2. Buat entri peminjaman baru
      const newBorrowing = queryRunner.manager.create(Borrowing, {
        bookId,
        userId,
        borrowDate: new Date(),
      });
      const savedBorrowing = await queryRunner.manager.save(newBorrowing);

      await queryRunner.commitTransaction();
      return savedBorrowing;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err; 
    } finally {
      await queryRunner.release();
    }
  }

  // =============================================================
  // OPERATION: RETURN BOOK (Transaction)
  // =============================================================
  async returnBook(borrowingId: string): Promise<Borrowing> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        const borrowing = await this.borrowingsRepository.findOne({ 
            where: { id: borrowingId, isReturned: false } 
        });

        if (!borrowing) {
            throw new NotFoundException('Active borrowing record not found.');
        }

        // 1. Tambah stok buku
        await queryRunner.manager.increment(Book, { id: borrowing.bookId }, 'stock', 1);
        
        // 2. Update status peminjaman
        borrowing.isReturned = true;
        borrowing.returnDate = new Date();
        const returnedBorrowing = await queryRunner.manager.save(borrowing);

        await queryRunner.commitTransaction();
        return returnedBorrowing;
    } catch (err) {
        await queryRunner.rollbackTransaction();
        throw err;
    } finally {
        await queryRunner.release();
    }
  }
}