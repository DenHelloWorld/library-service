import { IsUUID } from 'class-validator';
import { GetBookRequest } from '@DenHelloWorld/service-protos/dist/proto/library/library';

export class GetBookDto implements GetBookRequest {
  @IsUUID()
  id: string;
}
