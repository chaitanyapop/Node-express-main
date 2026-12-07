import express from "express";
import movieRouter from "./routes/movieRoutes.js";

const app = express();

const PORT = 5001;

app.get("/hello", (req, res) => {
  res.json({ message: "Hello world" });
});
app.use("/movies", movieRouter);

app.listen(PORT, () => {
  console.log("App listening at port 5001");
});
