// src/library/library.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LibraryController } from './library.controller';
import { LibraryService } from './library.service';
import { BookEntity } from '../books/entities/book.entity';
import { BorrowRecordEntity } from '../books/entities/borrow-record.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BookEntity, BorrowRecordEntity])],
  controllers: [LibraryController],
  providers: [LibraryService],
})
export class LibraryModule {}