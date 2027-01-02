import express from "express";
import authenticate from "../../middleware/authenticate.js";
import validate from "../../middleware/validate.js";
import * as movieController from "./movie.controller.js";
import {
  createMovieSchema,
  updateMovieSchema,
  movieIdSchema,
  listMoviesSchema,
} from "./schema/movie.validate.js";

const movieRouter = express.Router();

// All movie routes require authentication
movieRouter.use(authenticate);

movieRouter.get("/", validate(listMoviesSchema), movieController.getMovies);

movieRouter.get("/:id", validate(movieIdSchema), movieController.getMovie);

movieRouter.post("/", validate(createMovieSchema), movieController.createMovie);

movieRouter.put(
  "/:id",
  validate(updateMovieSchema),
  movieController.updateMovie,
);

movieRouter.delete(
  "/:id",
  validate(movieIdSchema),
  movieController.deleteMovie,
);

export default movieRouter;
