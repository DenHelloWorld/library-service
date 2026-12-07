import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { BorrowBookRequest } from '../../generated/proto/library/library';

export class BorrowBookDto implements BorrowBookRequest {
  @IsUUID()
  bookId: string;

  @IsString()
  @IsNotEmpty()
  customerId: string;
}
