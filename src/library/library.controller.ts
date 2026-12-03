import { Controller, UseFilters } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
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
import { LibraryService } from './library.service';
import { GrpcExceptionFilter } from './grpc-exception.filter';

@Controller()
@UseFilters(GrpcExceptionFilter)
export class LibraryController {
  constructor(private readonly libraryService: LibraryService) {}

  @GrpcMethod('LibraryService', 'CreateBook')
  createBook(data: CreateBookRequest): Promise<CreateBookResponse> {
    return this.libraryService.createBook(data);
  }

  @GrpcMethod('LibraryService', 'GetBook')
  getBook(data: GetBookRequest): Promise<GetBookResponse> {
    return this.libraryService.getBook(data);
  }

  @GrpcMethod('LibraryService', 'ListBooks')
  listBooks(data: ListBooksRequest): Promise<ListBooksResponse> {
    return this.libraryService.listBooks(data);
  }

  @GrpcMethod('LibraryService', 'BorrowBook')
  borrowBook(data: BorrowBookRequest): Promise<BorrowBookResponse> {
    return this.libraryService.borrowBook(data);
  }

  @GrpcMethod('LibraryService', 'ReturnBook')
  returnBook(data: ReturnBookRequest): Promise<ReturnBookResponse> {
    return this.libraryService.returnBook(data);
  }
}