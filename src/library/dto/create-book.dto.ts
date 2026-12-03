import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { CreateBookRequest } from '@DenHelloWorld/service-protos/dist/proto/library/library';

export class CreateBookDto implements CreateBookRequest {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  author: string;

  @IsInt()
  year: number;

  @IsInt()
  @Min(1)
  totalCopies: number;
}
