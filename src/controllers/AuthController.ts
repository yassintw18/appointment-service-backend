import { Context } from "koa";
import { AuthService } from "../services/AuthService";
import { loginSchema, registerSchema } from "../validation/schemas";

const authService = new AuthService();

export class AuthController {
  async register(ctx: Context) {
    const { error, value } = registerSchema.validate(ctx.request.body);
    if (error) {
      ctx.status = 400;
      ctx.body = { error: { code: "VALIDATION_ERROR", message: error.message } };
      return;
    }

    try {
      const result = await authService.register(value);
      ctx.body = { data: result };
    } catch (e: unknown) {
      const err = e as { status?: number; code?: string; message?: string };
      ctx.status = err.status || 500;
      ctx.body = { error: { code: err.code || "INTERNAL_ERROR", message: err.message } };
    }
  }

  async login(ctx: Context) {
    const { error, value } = loginSchema.validate(ctx.request.body);
    if (error) {
      ctx.status = 400;
      ctx.body = { error: { code: "VALIDATION_ERROR", message: error.message } };
      return;
    }

    try {
      const result = await authService.login(value);
      ctx.body = { data: result };
    } catch (e: unknown) {
      const err = e as { status?: number; code?: string; message?: string };
      ctx.status = err.status || 500;
      ctx.body = { error: { code: err.code || "INTERNAL_ERROR", message: err.message } };
    }
  }
}
