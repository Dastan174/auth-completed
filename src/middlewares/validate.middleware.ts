import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";
import { apiErrors } from "../utils/apiErrors";

export const validateMiddleware = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    let result = schema.safeParse(req.body);
    if (!result.success) {
      return next(
        apiErrors.badRequest(
          JSON.stringify(result.error.flatten().fieldErrors), //? форма ошибок через next
        ),
      );
    }

    req.body = result.data;
    next();
  };
};
