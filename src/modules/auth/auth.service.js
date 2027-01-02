import ConflictError from "../../shared/errors/ConflictError.js";
import UnauthorizedError from "../../shared/errors/UnauthorizedError.js";
import { createUser, findUserByEmail } from "./auth.repo.js";
import bcrypt from "bcrypt";
import { generateAccessToken } from "./auth.utils.js";
// import { ConflictError } from "../../shared/errors/ConflictError";

export const registerUser = async ({ name, email, password }) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new ConflictError("Email already registered");
  }
  const passwordHash = await bcrypt.hash(password, 12);
  try {
    const user = await createUser({ name, email, passwordHash });
    return user;
  } catch (err) {
    if ((err.code = "23505")) {
      throw new ConflictError("Email already registered");
    }
    throw err;
  }
};

export const loginUser = async ({ email, password }) => {
  const user = await findUserByEmail(email);
  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }
  const passwordMatches = await bcrypt.compare(password, user.password_hash);
  if (!passwordMatches) {
    throw new UnauthorizedError("Invalid email or password");
  }
  const accessToken = generateAccessToken(user?.id);
  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    accessToken,
  };
};
