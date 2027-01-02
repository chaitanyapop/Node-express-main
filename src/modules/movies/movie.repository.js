import pool from "../../config/database_config.js";
export const findAllMovies = async (userId, limit, offset) => {
  const result = await pool.query(
    `SELECT id, title, description, genre,
                release_year, created_at, updated_at
         FROM movies
         WHERE user_id = $1
         ORDER BY created_at DESC
         LIMIT $2 OFFSET $3`,
    [userId, limit, offset],
  );

  return result.rows;
};

// Get movie by ID
export const findMovieById = async (movieId, userId) => {
  const result = await pool.query(
    `SELECT *
         FROM movies
         WHERE id = $1 AND user_id = $2`,
    [movieId, userId],
  );

  return result.rows[0] ?? null;
};

export const insertMovie = async ({
  userId,
  title,
  description,
  genre,
  releaseYear,
}) => {
  const result = await pool.query(
    `INSERT INTO movies (
            user_id,
            title,
            description,
            genre,
            release_year
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
    [userId, title, description ?? null, genre, releaseYear],
  );

  return result.rows[0];
};

export const updateMovie = async ({
  movieId,
  userId,
  title,
  description,
  genre,
  releaseYear,
}) => {
  const result = await pool.query(
    `UPDATE movies
         SET title = $1,
             description = $2,
             genre = $3,
             release_year = $4,
             updated_at = NOW()
         WHERE id = $5 AND user_id = $6
         RETURNING *`,
    [title, description ?? null, genre, releaseYear, movieId, userId],
  );

  return result.rows[0] ?? null;
}; // Delete movie
export const deleteMovie = async (movieId, userId) => {
  const result = await pool.query(
    `DELETE FROM movies
         WHERE id = $1 AND user_id = $2
         RETURNING id`,
    [movieId, userId],
  );

  return result.rows[0] ?? null;
};
