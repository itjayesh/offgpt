import { Sequelize } from 'sequelize-typescript';
import { logger } from '../utils/logger';
import path from 'path';

const sequelize = new Sequelize({
  database: process.env.DB_NAME || 'offgpt',
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  dialect: 'postgres',
  models: [path.join(__dirname, '../models')],
  logging: process.env.NODE_ENV === 'development'
    ? (msg) => logger.debug(msg)
    : false,
  pool: {
    max: 10,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  define: {
    timestamps: true,
    underscored: true,
  },
});

export { sequelize };
