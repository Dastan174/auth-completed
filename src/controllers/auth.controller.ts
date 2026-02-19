import { NextFunction, Request, Response } from "express";
import {
  loginService,
  logoutService,
  profileService,
  refreshService,
  registerService,
} from "../services/auth.service";

export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    const result = await registerService(email, password);

    res.status(201).json({
      message: "registered",
      user: result,
    });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const result = await loginService(email, password);

    res.cookie("refreshToken", result.tokens.refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    res.status(201).json({
      message: "login",
      user: result.email,
      accessToken: result.tokens.accessToken,
    });
  } catch (error) {
    next(error);
  }
};

export const refreshController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { refreshToken } = req.cookies;

    const result = await refreshService(refreshToken);

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const logoutController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { refreshToken } = req.cookies;

    const result = await logoutService(refreshToken);

    res.clearCookie("refreshToken");

    res.status(201).json({
      message: "logout",
    });
  } catch (error) {
    next(error);
  }
};

export const profileController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await profileService(req.user?.id);

    res.status(201).json({
      message: "Your profile",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
