import { NextFunction, Request, Response } from "express";

// @TODO: Extend Error, add error code and handle any error by throwing them and catching all of them here

const errorHandler = (
  _err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  res.status(500).json({ error: "Internal server error" });
};

export default errorHandler;
