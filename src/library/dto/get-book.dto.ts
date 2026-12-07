import { IsUUID } from 'class-validator';
import { GetBookRequest } from '../../generated/proto/library/library';

export class GetBookDto implements GetBookRequest {
  @IsUUID()
  id: string;
}
