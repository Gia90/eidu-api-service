import logger from "../utils/logger";
import { NextFunction, Request, Response } from "express";

const errorLogger = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  logger.error(err.message, {
    message: err.message,
    stack: err.stack,
    method: req.method,
    url: req.url,
  });
  next(err);
};

export default errorLogger;
