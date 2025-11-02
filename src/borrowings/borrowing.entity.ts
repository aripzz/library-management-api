import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Book } from '../books/book.entity';

@Entity('borrowings')
export class Borrowing {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Relasi ke User (Many Borrowings to One User)
  @ManyToOne(() => User, (user) => user.borrowings)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column() // Foreign Key
  userId: string;

  // Relasi ke Book (Many Borrowings to One Book)
  @ManyToOne(() => Book, (book) => book.borrowings)
  @JoinColumn({ name: 'bookId' })
  book: Book;

  @Column() // Foreign Key
  bookId: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  borrowDate: Date;

  @Column({ type: 'timestamp', nullable: true })
  returnDate: Date | null;

  @Column({ default: false })
  isReturned: boolean;
}