import pool from "../../config/database_config.js";
// from this place we make the db calls
export const findUserByEmail = async (email) => {
  const result = pool.query(
    `SELECT id, name, email, password_hash
        FROM users
        WHERE email = $1`,
    [email],
  );
  return result.rows[0] ?? null;
};

export const createUser = async ({ name, email, passwordHash }) => {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash)
        VALUES ($1, $2, $3),
        RETURNING id, name, email, created_at`,
  );
  return result.rows[0] ?? null; // this is "??" nullish operator if left side value is null or undefined then value we have
  // mentioned on the right side will get returned in our case it is null
};
