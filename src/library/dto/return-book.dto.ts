import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { ReturnBookRequest } from '@DenHelloWorld/service-protos/dist/proto/library/library';

export class ReturnBookDto implements ReturnBookRequest {
  @IsUUID()
  bookId: string;

  @IsString()
  @IsNotEmpty()
  customerId: string;
}
