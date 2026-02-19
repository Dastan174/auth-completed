import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiErrors";

export const roleMiddleware = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!roles.includes(req.user?.role)) {
      return next(apiErrors.forbidden("Role Error, Access denied")); //? throw эмес next 
    }

    next();
  };
};
