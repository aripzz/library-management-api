// src/books/books.controller.ts
import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { BooksService } from './books.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // Dari Jawaban 2
import { RolesGuard } from '../auth/roles.guard'; // Akan dibuat di Jawaban 4
import { Roles } from '../auth/roles.decorator'; // Akan dibuat di Jawaban 4


@Controller('books')
@UseGuards(JwtAuthGuard, RolesGuard) 
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // POST: CREATE (Hanya Admin yang bisa membuat buku)
  @Post()
  @Roles('admin') 
  create(@Body() data: any) {
    return this.booksService.create(data);
  }

  // GET: READ ALL (Member dan Admin bisa melihat daftar)
  @Get()
  @Roles('admin', 'member') 
  findAll() {
    return this.booksService.findAll();
  }

  // UNTUK GOOGLE BOOKS API
  @Get('search-external')
  @Roles('admin') // Hanya Admin yang boleh memanggil API eksternal
  async searchExternal(@Query('isbn') isbn: string) {
    if (!isbn) {
      return { message: 'Query parameter "isbn" is required.'};
    }
    // Panggil method dari service
    const data = this.booksService.fetchDataFromGoogle(isbn);
    if (!data) {
        return { message: 'Data buku tidak ditemukan di Google Books.' };
    }
    return data;
  }

  // GET: READ ONE (Member dan Admin bisa melihat detail)
  @Get(':id')
  @Roles('admin', 'member')
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(id);
  }

  // PUT: UPDATE (Hanya Admin yang bisa update)
  @Put(':id')
  @Roles('admin')
  update(@Param('id') id: string, @Body() data: any) {
    return this.booksService.update(id, data);
  }

  // DELETE: DELETE (Hanya Admin yang bisa hapus)
  @Delete(':id')
  @Roles('admin')
  remove(@Param('id') id: string) {
    return this.booksService.remove(id);
  }
}