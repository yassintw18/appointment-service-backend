import { Context, Next } from "koa";
import jwt from "jsonwebtoken";

import { env } from "../config/env";

interface JwtPayload {
  userId: string;
}

export async function authMiddleware(ctx: Context, next: Next) {
  const header = ctx.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    ctx.status = 401;
    ctx.body = { error: { code: "UNAUTHORIZED", message: "Authorization header missing" } };
    return;
  }
  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, env.jwtSecret) as JwtPayload;
    ctx.state.userId = payload.userId;
  } catch {
    ctx.status = 401;
    ctx.body = { error: { code: "UNAUTHORIZED", message: "Invalid token" } };
    return;
  }
  await next();
}

