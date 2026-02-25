import Router from "@koa/router";
import { AuthController } from "../controllers/AuthController";

const router = new Router({
  prefix: "/api/auth"
});

const authController = new AuthController();

router.post("/register", authController.register);
router.post("/login", authController.login);

export default router;

