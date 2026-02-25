import Koa from "koa";
import bodyParser from "koa-bodyparser";
import logger from "koa-logger";

import { sequelize } from "./config/database";
import { AppointmentService } from "./models/AppointmentService";
import { User } from "./models/User";
import ratelimit from "koa-ratelimit";
import { errorHandler } from "./middlewares/errorHandler";
import authRouter from "./routes/auth";
import servicesRouter from "./routes/appointmentServices";

export async function createApp() {
  await sequelize.authenticate();
  await sequelize.sync();

  const app = new Koa();
  app.use(logger());
  app.use(errorHandler);

  // Rate limit
  const db = new Map();
  app.use(
    ratelimit({
      driver: "memory",
      db: db,
      duration: 60000,
      errorMessage: "Too many requests, please try again later.",
      id: (ctx) => ctx.ip,
      headers: {
        remaining: "Rate-Limit-Remaining",
        reset: "Rate-Limit-Reset",
        total: "Rate-Limit-Total"
      },
      max: 100,
      disableHeader: false
    })
  );

  app.use(bodyParser());
  app.use(authRouter.routes());
  app.use(authRouter.allowedMethods());
  app.use(servicesRouter.routes());
  app.use(servicesRouter.allowedMethods());

  return app;
}

export function ensureModelsLoaded() {
  return { User, AppointmentService };
}

