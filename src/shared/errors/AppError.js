class AppError extends Error {
  constructor(message, statuscode = 500, code = "INTERNAL_ERROR") {
    super(message);
    this.statuscode = statuscode;
    this.code = code;
    this.isOperational = true;
  }
}
export default AppError;
