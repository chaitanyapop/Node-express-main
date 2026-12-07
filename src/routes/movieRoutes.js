import express from "express";
const movieRouter = express.Router();

movieRouter.get("/getMovies", (req, res) => {
  return res.json({ message: "this is get all movies" });
});

export default movieRouter;
