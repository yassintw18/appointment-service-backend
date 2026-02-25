import Router from "@koa/router";
import { AppointmentServiceController } from "../controllers/AppointmentServiceController";
import { authMiddleware } from "../middlewares/auth";

const router = new Router({
  prefix: "/api/services"
});

const serviceController = new AppointmentServiceController();

router.get("/", serviceController.listPublic);
router.get("/:id", serviceController.getPublic);
router.post("/", authMiddleware, serviceController.create);
router.put("/:id", authMiddleware, serviceController.update);
router.delete("/:id", authMiddleware, serviceController.delete);

export default router;

