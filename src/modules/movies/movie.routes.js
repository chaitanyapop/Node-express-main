import express from "express";
import authenticate from "../../middleware/authenticate.js";
import validate from "../../middleware/validate.js";
import * as movieController from "./movie.controller.js";
import {
  createMovieSchema,
  updateMovieSchema,
  movieIdSchema,
  listMoviesSchema,
} from "./movie.validation.js";

const router = express.Router();

// All movie routes require authentication
router.use(authenticate);

router.get("/", validate(listMoviesSchema), movieController.getMovies);

router.get("/:id", validate(movieIdSchema), movieController.getMovie);

router.post("/", validate(createMovieSchema), movieController.createMovie);

router.put("/:id", validate(updateMovieSchema), movieController.updateMovie);

router.delete("/:id", validate(movieIdSchema), movieController.deleteMovie);

export default router;
