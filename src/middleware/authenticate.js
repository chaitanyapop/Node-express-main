import { verifyAccessToken } from "../modules/auth/auth.utils.js";
import UnauthorizedError from "../shared/errors/UnauthorizedError.js";

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthorizedError("Access token required"));
  }
  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(new UnauthorizedError("Access token required"));
  }
  try {
    const decode = verifyAccessToken(token);
    req.user = {
      id: decode.sub, // We're attaching the authenticated user's identity to the request object.
    };
    next();
  } catch (err) {
    return next(new UnauthorizedError("Invalid or expired token"));
  }
};

export default authenticate;
