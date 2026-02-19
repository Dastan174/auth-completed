import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiErrors";

export const errorHandlerMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err.status && err.message) {
    return res.status(err.status).json(err.message);
  }

  res.status(500).json({
    message: "Internal Server Error",
  });
};
