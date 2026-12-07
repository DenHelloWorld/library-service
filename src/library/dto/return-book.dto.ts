import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ReturnBookRequest } from '../../generated/proto/library/library';

export class ReturnBookDto implements ReturnBookRequest {
  @IsUUID()
  bookId: string;

  @IsString()
  @IsNotEmpty()
  customerId: string;
}
