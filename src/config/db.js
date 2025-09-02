import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME,      // nome do banco
  process.env.DB_USER,      // usuário
  process.env.DB_PASSWORD,  // senha
  {
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432,
    dialect: "postgres",
    logging: false,  // true se quiser ver queries no console
  }
);