import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('authors')
@UseGuards(JwtAuthGuard, RolesGuard) // Lindungi semua endpoint
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  // POST: CREATE Author (Hanya Admin yang boleh)
  @Post()
  @Roles('admin') 
  // data: { name: string, bio: string }
  create(@Body() data: any) {
    return this.authorsService.create(data);
  }

  // GET: READ ALL Authors (Member dan Admin boleh melihat)
  @Get()
  @Roles('admin', 'member') 
  findAll() {
    return this.authorsService.findAll();
  }

  // GET: READ ONE Author
  @Get(':id')
  @Roles('admin', 'member')
  findOne(@Param('id') id: string) {
    return this.authorsService.findOne(id);
  }
  
  // Endpoint UPDATE dan DELETE diabaikan untuk kesederhanaan Jawaban 7
}