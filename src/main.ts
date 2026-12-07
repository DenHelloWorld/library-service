import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppModule } from './app.module';
import { createRpcValidationPipe } from './common/rpc-validation.pipe';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const port = process.env.LIBRARY_SERVICE_PORT ?? 50052;
  const url = `0.0.0.0:${port}`;

  const options: MicroserviceOptions = {
    transport: Transport.GRPC,
    options: {
      package: 'library.v1',
      protoPath: join(process.cwd(), 'dist/proto/library/library.proto'),
      loader: {
        includeDirs: [join(process.cwd(), 'dist')],
      },
      url,
    },
  };

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, options);

  app.useGlobalPipes(createRpcValidationPipe());

  await app.listen();
  logger.log(`gRPC LibraryService is running on ${url}`);
}

void bootstrap();
