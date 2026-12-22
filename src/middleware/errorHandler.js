import { success, ZodError } from "zod";
import AppError from "../shared/errors/AppError.js";

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  // handle zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      code: "VALIDATION_ERROR",
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  //Handle known application error
  if (err instanceof AppError) {
    return res.status(err.statuscode).json({
      success: false,
      message: err.message,
      code: err.code,
    });
  }

  //log unexpected error for debugging
  console.log("Unexpected error occured");

  return res.status(500).json({
    success: false,
    message: "Internal server error",
    code: "INTERNAL_ERROR",
  });
};

export default errorHandler;
