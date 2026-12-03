import { Controller, UseFilters } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import {
  CreateBookResponse,
  GetBookResponse,
  ListBooksResponse,
  BorrowBookResponse,
  ReturnBookResponse,
} from '@DenHelloWorld/service-protos/dist/proto/library/library';
import { LibraryService } from './library.service';
import { GrpcExceptionFilter } from './grpc-exception.filter';
import { CreateBookDto } from './dto/create-book.dto';
import { GetBookDto } from './dto/get-book.dto';
import { ListBooksDto } from './dto/list-books.dto';
import { BorrowBookDto } from './dto/borrow-book.dto';
import { ReturnBookDto } from './dto/return-book.dto';

@Controller()
@UseFilters(GrpcExceptionFilter)
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @GrpcMethod('LibraryService', 'CreateBook')
  createBook(data: CreateBookDto): Promise<CreateBookResponse> {
    return this.libraryService.createBook(data);
  }

  @GrpcMethod('LibraryService', 'GetBook')
  getBook(data: GetBookDto): Promise<GetBookResponse> {
    return this.libraryService.getBook(data);
  }

  @GrpcMethod('LibraryService', 'ListBooks')
  listBooks(data: ListBooksDto): Promise<ListBooksResponse> {
    return this.libraryService.listBooks(data);
  }

  @GrpcMethod('LibraryService', 'BorrowBook')
  borrowBook(data: BorrowBookDto): Promise<BorrowBookResponse> {
    return this.libraryService.borrowBook(data);
  }

  @GrpcMethod('LibraryService', 'ReturnBook')
  returnBook(data: ReturnBookDto): Promise<ReturnBookResponse> {
    return this.libraryService.returnBook(data);
  }
}
