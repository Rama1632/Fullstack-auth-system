import 'dotenv/config';
import { Sequelize } from 'sequelize';

const connectionUri =
  process.env.DATABASE_URL ||
  process.env.MYSQL_URL ||
  process.env.MYSQL_PUBLIC_URL ||
  null;

const useSsl = process.env.DB_SSL === 'true';

const baseConfig = {
  dialect: 'mysql',
  logging: false,
  dialectOptions: useSsl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
    : {}
};

const sequelize = connectionUri
  ? new Sequelize(connectionUri, baseConfig)
  : new Sequelize(
      process.env.DB_NAME || 'auth_system',
      process.env.DB_USER || 'root',
      process.env.DB_PASSWORD || '',
      {
        ...baseConfig,
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || 3306)
      }
    );

const connectDatabase = async () => {
  await sequelize.authenticate();
  console.log('MySQL connection established successfully.');
};

const syncDatabase = async () => {
  await sequelize.sync();
  console.log('Database synced successfully.');
};

export { sequelize, connectDatabase, syncDatabase };
