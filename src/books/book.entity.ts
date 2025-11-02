import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Borrowing } from '../borrowings/borrowing.entity'; // Akan dibuat di Jawaban 6
import { Author } from '../authors/author.entity'; // Akan dibuat di Jawaban 7

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ unique: true })
  isbn: string;

  @Column({ type: 'int', default: 0 })
  stock: number; // Jumlah stok buku

  @Column({ default: true })
  isAvailable: boolean;
  
  // Relasi Many-to-One ke Author (dari Jawaban 7)
  @ManyToOne(() => Author, (author) => author.books)
  @JoinColumn({ name: 'authorId' })
  author: Author;
  
  @Column({ nullable: true })
  authorId: string;
  
  // Relasi One-to-Many ke Borrowing (dari Jawaban 6)
  @OneToMany(() => Borrowing, (borrowing) => borrowing.book)
  borrowings: Borrowing[];
}