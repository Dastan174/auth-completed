import { Router } from "express";
import {
  loginController,
  logoutController,
  profileController,
  refreshController,
  registerController,
} from "../controllers/auth.controller";
import { roleMiddleware } from "../middlewares/role.middleware";
import { validateMiddleware } from "../middlewares/validate.middleware";
import { authSchema } from "../schemas/auth.schema";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

router.post("/register", validateMiddleware(authSchema), registerController);
router.post("/login", validateMiddleware(authSchema), loginController);
router.post("/refresh", refreshController);
router.post("/logout", logoutController);
router.get("/profile", authMiddleware, profileController); // authMiddleware кошулду 

export default router;
