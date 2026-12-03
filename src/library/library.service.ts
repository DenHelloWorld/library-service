import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { status } from '@grpc/grpc-js';
import {
  CreateBookRequest,
  CreateBookResponse,
  GetBookRequest,
  GetBookResponse,
  ListBooksRequest,
  ListBooksResponse,
  BorrowBookRequest,
  BorrowBookResponse,
  ReturnBookRequest,
  ReturnBookResponse,
} from '@DenHelloWorld/service-protos/dist/proto/library/library';
import { Book } from '@DenHelloWorld/service-protos/dist/proto/library/book';
import { BorrowRecord } from '@DenHelloWorld/service-protos/dist/proto/library/borrow_record';
import { BookEntity } from '../books/entities/book.entity';
import { toTimestamp } from '../common/timestamp.util';

@Injectable()
export class LibraryService {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    @InjectRepository(BookEntity) private readonly bookRepository: Repository<BookEntity>,
  ) {}

  async createBook(request: CreateBookRequest): Promise<CreateBookResponse> {
    const book = this.bookRepository.create({
      title: request.title,
      author: request.author,
      year: request.year,
      totalCopies: request.totalCopies,
      availableCopies: request.totalCopies,
    });
    const saved = await this.bookRepository.save(book);
    return { data: this.toBookPayload(saved) };
  }

  async getBook(request: GetBookRequest): Promise<GetBookResponse> {
    const book = await this.bookRepository.findOneBy({ id: request.id });
    if (!book) {
      throw new RpcException({ code: status.NOT_FOUND, message: 'Book not found' });
    }
    return { data: this.toBookPayload(book) };
  }

  async listBooks(_: ListBooksRequest): Promise<ListBooksResponse> {
    const books = await this.bookRepository.find();
    return { data: books.map((book) => this.toBookPayload(book)) };
  }

  async borrowBook(request: BorrowBookRequest): Promise<BorrowBookResponse> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const [updatedBooks] = await queryRunner.query(
        `UPDATE "books"
         SET "availableCopies" = "availableCopies" - 1
         WHERE "id" = $1 AND "availableCopies" > 0
         RETURNING "id"`,
        [request.bookId],
      );

      if (updatedBooks.length === 0) {
        throw new RpcException({
          code: status.FAILED_PRECONDITION,
          message: 'Book not found or no copies available',
        });
      }

      const inserted = await queryRunner.query(
        `INSERT INTO "borrow_records" ("bookId", "customerId", "borrowedAt")
         VALUES ($1, $2, now())
         RETURNING "id", "bookId", "customerId", "borrowedAt", "returnedAt"`,
        [request.bookId, request.customerId],
      );

      await queryRunner.commitTransaction();

      return { data: this.toBorrowRecordPayload(inserted[0]) };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async returnBook(request: ReturnBookRequest): Promise<ReturnBookResponse> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const [updatedRecords] = await queryRunner.query(
        `UPDATE "borrow_records"
         SET "returnedAt" = now()
         WHERE "bookId" = $1 AND "customerId" = $2 AND "returnedAt" IS NULL
         RETURNING "id", "bookId", "customerId", "borrowedAt", "returnedAt"`,
        [request.bookId, request.customerId],
      );

      if (updatedRecords.length === 0) {
        throw new RpcException({
          code: status.FAILED_PRECONDITION,
          message: 'No active borrow record found for this book and customer',
        });
      }

      await queryRunner.query(
        `UPDATE "books" SET "availableCopies" = "availableCopies" + 1 WHERE "id" = $1`,
        [request.bookId],
      );

      await queryRunner.commitTransaction();

      return { data: this.toBorrowRecordPayload(updatedRecords[0]) };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  private toBookPayload(book: BookEntity): Book {
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      year: book.year,
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
      createdAt: toTimestamp(book.createdAt),
      updatedAt: toTimestamp(book.updatedAt),
    };
  }

  private toBorrowRecordPayload(row: {
    id: string;
    bookId: string;
    customerId: string;
    borrowedAt: Date;
    returnedAt: Date | null;
  }): BorrowRecord {
    return {
      id: row.id,
      bookId: row.bookId,
      customerId: row.customerId,
      borrowedAt: toTimestamp(row.borrowedAt),
      returnedAt: row.returnedAt ? toTimestamp(row.returnedAt) : undefined,
    };
  }
}