import express from "express";
import { env } from "./config/env.js";
import errorHandler from "./middleware/errorHandler.js";
import helmet from "helmet";
import cors from "cors";
import movieRouter from "./modules/movies/movie.routes.js";
import authRouter from "./modules/auth/auth.routes.js";
import rateLimit from "express-rate-limit";
import notFound from "./middleware/notFound.js";

const app = express();

app.use(helmet());
app.disable("x-powered-by");
// CORS
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
// Body parser with size limit
app.use(
  express.json({
    limit: "10kb",
  }),
);
// Rate limiting for login and registration
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy",
  });
});
app.use("/api/auth", authLimiter, authRouter);

app.use("/api/movies", movieRouter);

// 404 handler
app.use(notFound);

// Central error handler - must be last
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log("App listening at port 5001");
});

export default app;
