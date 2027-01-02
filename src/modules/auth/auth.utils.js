import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

// this is a utility function can be reused to create jwt token
export const generateAccessToken = (userId) => {
  return jwt.sign({}, env.JWT_SECRET, {
    algorithm: "HS256",
    subject: String(userId),
    expiresIn: env.JWT_EXPIRES_IN,
    issuer: "movie-management-api",
    audience: "movie-management-client",
  });
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, env.JWT_SECRET, {
    algorithms: ["HS256"],
    issuer: "movie-management-api",
    audience: "movie-management-client",
  });
};
