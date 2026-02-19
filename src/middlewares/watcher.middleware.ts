import { NextFunction, Request, Response } from "express";

export const watcherMiddleware = (
  req: any,
  res: Response,
  next: NextFunction,
) => {
  console.log(
    `
    email       ||       time     ||        method
    ${req.user?.email} || ${new Date()} => ${req.method}
    `,
  );

  next();
};
