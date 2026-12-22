import express from "express";
import movieRouter from "./routes/movieRoutes.js";
import { env } from "./config/env.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.get("/hello", (req, res) => {
  res.json({ message: "Hello world" });
});
app.use("/movies", movieRouter);

//Error handler
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log("App listening at port 5001");
});
