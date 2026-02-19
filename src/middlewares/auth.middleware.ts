import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiErrors";
import jwt from "jsonwebtoken";
import { secret_access_key } from "../utils/generateToken";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) next(apiErrors.unauthorized("Unauthorized")); //? next, throw эмес

  let decoded;
  try {
    decoded = jwt.verify(token!, secret_access_key);
    req.user = decoded;

    next();
  } catch (error) {
    return next(apiErrors.unauthorized("Invalid token")); //? next, res эмес
  }
};
