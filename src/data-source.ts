import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { createDatabaseOptions } from './database.config';

config();

export default new DataSource({
  ...createDatabaseOptions((key, def) => process.env[key] ?? def),
  migrations: ['dist/migrations/*.js'],
  synchronize: false,
});
