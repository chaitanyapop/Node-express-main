import express from "express";
import validate from "../../middleware/validate.js";
import { loginSchema, registerSchema } from "./schema/auth.validation.js";
import { login, register } from "./auth.controller.js";

const authRouter = express.Router();

authRouter.post("/register", validate(registerSchema), register);
authRouter.post("/login", validate(loginSchema), login);

export default authRouter;
