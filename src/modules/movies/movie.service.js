import {
  findAllMovies,
  findMovieById,
  insertMovie,
  updateMovie,
  deleteMovie,
} from "./movie.repository.js";
import NotFoundError from "../../shared/errors/NotFoundError.js";

export const getMovies = async (userId, page, limit) => {
  const offset = (page - 1) * limit;

  return findAllMovies(userId, limit, offset);
};

export const getMovie = async (movieId, userId) => {
  const movie = await findMovieById(movieId, userId);

  if (!movie) {
    throw new NotFoundError("Movie not found");
  }

  return movie;
};

export const createMovie = async (userId, movieData) => {
  return insertMovie({
    userId,
    ...movieData,
  });
};

export const editMovie = async (movieId, userId, movieData) => {
  const movie = await updateMovie({
    movieId,
    userId,
    ...movieData,
  });

  if (!movie) {
    throw new NotFoundError("Movie not found");
  }

  return movie;
};

export const removeMovie = async (movieId, userId) => {
  const movie = await deleteMovie(movieId, userId);

  if (!movie) {
    throw new NotFoundError("Movie not found");
  }

  return movie;
};
