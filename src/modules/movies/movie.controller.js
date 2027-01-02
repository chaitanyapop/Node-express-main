import * as movieService from "./movie.service.js";
import ApiResponse from "../../shared/response/ApiResponse.js";
export const getMovies = async (req, res) => {
  const { page, limit } = req.validated.query;

  const movies = await movieService.getMovies(req.user.id, page, limit);

  return ApiResponse.Success(res, {
    message: "Movies fetched successfully",
    data: movies,
    meta: {
      page,
      limit,
      count: movies.length,
    },
  });
};

export const getMovie = async (req, res) => {
  const { id } = req.validated.params;

  const movie = await movieService.getMovie(id, req.user.id);

  return ApiResponse.Success(res, {
    message: "Movie fetched successfully",
    data: movie,
  });
};

export const createMovie = async (req, res) => {
  const movie = await movieService.createMovie(req.user.id, req.validated.body);

  return ApiResponse.Success(res, {
    statusCode: 201,
    message: "Movie created successfully",
    data: movie,
  });
};

export const updateMovie = async (req, res) => {
  const { id } = req.validated.params;

  const movie = await movieService.editMovie(
    id,
    req.user.id,
    req.validated.body,
  );

  return ApiResponse.success(res, {
    message: "Movie updated successfully",
    data: movie,
  });
};

export const deleteMovie = async (req, res) => {
  const { id } = req.validated.params;

  await movieService.removeMovie(id, req.user.id);

  return ApiResponse.success(res, {
    message: "Movie deleted successfully",
    data: null,
  });
};
