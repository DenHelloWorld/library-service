import { ArgumentsHost, Catch } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { Observable, throwError } from 'rxjs';
import { status } from '@grpc/grpc-js';

interface PostgresErrorLike {
  code?: unknown;
  driverError?: {
    code?: unknown;
  };
}

function getPostgresErrorCode(exception: unknown): string | undefined {
  if (typeof exception !== 'object' || exception === null) {
    return undefined;
  }

  const candidate = exception as PostgresErrorLike;
  if (typeof candidate.code === 'string') {
    return candidate.code;
  }

  if (
    typeof candidate.driverError === 'object' &&
    candidate.driverError !== null &&
    typeof candidate.driverError.code === 'string'
  ) {
    return candidate.driverError.code;
  }

  return undefined;
}

@Catch()
export class GrpcExceptionFilter extends BaseRpcExceptionFilter {
  public catch(exception: unknown, host: ArgumentsHost): Observable<never> {
    if (exception instanceof RpcException) {
      return throwError(() => exception.getError());
    }

    const postgresErrorCode = getPostgresErrorCode(exception);

    if (postgresErrorCode === '23505') {
      return throwError(() => ({
        code: status.ALREADY_EXISTS,
        message: 'Record already exists',
      }));
    }

    if (postgresErrorCode === '23502') {
      return throwError(() => ({
        code: status.INVALID_ARGUMENT,
        message: 'A required field is missing',
      }));
    }

    if (postgresErrorCode === '22P02') {
      return throwError(() => ({
        code: status.INVALID_ARGUMENT,
        message: 'Invalid field format',
      }));
    }

    return super.catch(exception, host) as Observable<never>;
  }
}
