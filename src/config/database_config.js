import pg from "pg";
import { env } from "./env.js";

const { Pool } = pg;

//create one shared pool. This mainly a DB connection
const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 3000,
  connectionTimeoutMillis: 5000,
});

//log unexpected errors on idle client
pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

//check database connectivity
export const connectDb = async () => {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Postgres connected successfully", result.rows[0].now);
  } catch (error) {
    console.log("Postgres connection failed", error);
    throw error;
  }
};

//disconnect db connectivity
export const disconnectDb = async () => {
  try {
    await pool.end();
    console.log("Database connextion closed successfully");
  } catch (error) {
    console.log("Error in database connection closing");
    throw error;
  }
};

export default pool;
