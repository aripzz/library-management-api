import { Controller, Post, Body, UseGuards, Put, Param } from '@nestjs/common';
import { BorrowingsService } from './borrowings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; 
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('borrowings')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BorrowingsController {
  constructor(private readonly borrowingsService: BorrowingsService) {}

  // Peminjaman Buku 
  @Post('borrow')
  @Roles('member', 'admin') 
  // data: { bookId: string, userId: string }
  borrow(@Body() data: any) { 
    return this.borrowingsService.borrowBook(data);
  }

  // Pengembalian Buku
  @Put('return/:id')
  @Roles('admin') 
  return(@Param('id') borrowingId: string) {
    return this.borrowingsService.returnBook(borrowingId);
  }
}