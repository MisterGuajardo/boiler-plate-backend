import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  //'mssql', 'postgres', 'mysql', 'oracle', etc.
  type: process.env.DB_TYPE,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '1433', 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  name: process.env.DB_NAME,
  // sync must be false in production to avoid data loss, but can be true in development for convenience
  synchronize: process.env.DB_SYNCHRONIZE === 'true',
}));
