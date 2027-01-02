import ApiResponse from "../../shared/response/ApiResponse.js";
import { loginUser, registerUser } from "./auth.service.js";

export const register = async (req, res) => {
  const user = await registerUser(req.validated.body);

  return ApiResponse.Success(res, {
    statusCode: 201,
    message: "User registered successfully",
    data: user,
  });
};

export const login = async (req, res) => {
  const result = await loginUser(req.validated.body);
  return ApiResponse.Success(res, {
    message: "Login successful",
    data: result,
  });
};
