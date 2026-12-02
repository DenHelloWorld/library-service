import { config } from 'dotenv';
import { DataSource } from 'typeorm';
import { createDatabaseOptions } from './database.config';

const { parsed: env = {} } = config();

export default new DataSource({
  ...createDatabaseOptions((key, def) => env[key] ?? def),
  migrations: ['dist/migrations/*.js'],
  synchronize: false,
});
