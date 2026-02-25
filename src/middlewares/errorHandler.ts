import { Context, Next } from "koa";

export async function errorHandler(ctx: Context, next: Next) {
  try {
    await next();
  } catch (error) {
    process.stderr.write(`${String(error)}\n`);
    ctx.status = 500;
    ctx.body = { error: { code: "INTERNAL_ERROR", message: "Unexpected error" } };
  }
}
