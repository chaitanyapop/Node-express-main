import express from "express";
import validate from "../../middleware/validate";
import { loginSchema, registerSchema } from "./schema/auth.validation";
import { login, register } from "./auth.controller";

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
