const express = require("express");
const movieRouter = express.Router();

movieRouter.get("/getMovies", (req, res) => {
  return res.json({ message: "this is get all movies" });
});

module.exports = movieRouter;
