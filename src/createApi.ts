import cookieParser from "cookie-parser";
import express from "express";
import authRouter from "./routes/auth.route";
import { watcherMiddleware } from "./middlewares/watcher.middleware";
import { errorHandlerMiddleware } from "./middlewares/errorHandler.middleware";
import { globalRateLimitMiddleware } from "./middlewares/rateLimit.middleware";

const createApi = () => {
  const app = express();

  app.use(express.json());
  app.use(cookieParser());
  app.use(globalRateLimitMiddleware);

  app.use(watcherMiddleware);

  app.use("/auth", authRouter);

  app.use(errorHandlerMiddleware);

  return app;
};

export default createApi;
