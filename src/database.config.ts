import { DataSourceOptions } from 'typeorm';
import { BookEntity } from './books/entities/book.entity';
import { BorrowRecordEntity } from './books/entities/borrow-record.entity';

export function createDatabaseOptions(
  get: (key: string, def: string) => string,
): DataSourceOptions {
  return {
    type: 'postgres' as const,
    host: get('DB_HOST', 'localhost'),
    port: Number(get('DB_PORT', '5432')),
    username: get('DB_USERNAME', 'postgres'),
    password: get('DB_PASSWORD', 'postgres'),
    database: get('DB_DATABASE', 'library_db'),
    entities: [BookEntity, BorrowRecordEntity],
  };
}
