import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule], // ⭐ INI YANG KURANG
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}
