import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

export const db = new Pool({
  host: process.env.DB_HOST,             // <-- socket directory
  port: Number(process.env.DB_PORT),     // <-- 5434
  user: process.env.DB_USER,             // <-- codespace
  password: process.env.DB_PASSWORD,     // <-- empty
  database: process.env.DB_NAME,         // <-- store_health_db
});
