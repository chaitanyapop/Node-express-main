import NotFoundError from "../shared/errors/NotFoundError.js";

const notFound = (req, res, next) => {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
};

export default notFound;
