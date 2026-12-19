class ApiResponse {
  static Success(
    res,
    { statusCode = 200, message = "Success", data = null, meta = undefined },
  ) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      ...(meta && { meta }),
    });
  }
}

export default ApiResponse;
