import { Context } from "koa";
import { AppointmentServiceService } from "../services/AppointmentServiceService";
import { createServiceSchema, updateServiceSchema } from "../validation/schemas";

const serviceService = new AppointmentServiceService();

export class AppointmentServiceController {
  async listPublic(ctx: Context) {
    const services = await serviceService.listPublic();
    ctx.body = { data: services };
  }

  async getPublic(ctx: Context) {
    const id = ctx.params.id;
    try {
      const service = await serviceService.getPublic(id);
      ctx.body = { data: service };
    } catch (e: unknown) {
      const err = e as { status?: number; code?: string; message?: string };
      ctx.status = err.status || 500;
      ctx.body = { error: { code: err.code || "INTERNAL_ERROR", message: err.message } };
    }
  }

  async create(ctx: Context) {
    const { error, value } = createServiceSchema.validate(ctx.request.body);
    if (error) {
      ctx.status = 400;
      ctx.body = { error: { code: "VALIDATION_ERROR", message: error.message } };
      return;
    }
    const userId = ctx.state.userId as string;
    const service = await serviceService.create(value, userId);
    ctx.status = 201;
    ctx.body = { data: service };
  }

  async update(ctx: Context) {
    const id = ctx.params.id;
    const { error, value } = updateServiceSchema.validate(ctx.request.body);
    if (error) {
      ctx.status = 400;
      ctx.body = { error: { code: "VALIDATION_ERROR", message: error.message } };
      return;
    }
    const userId = ctx.state.userId as string;
    try {
      const service = await serviceService.update(id, value, userId);
      ctx.body = { data: service };
    } catch (e: unknown) {
      const err = e as { status?: number; code?: string; message?: string };
      ctx.status = err.status || 500;
      ctx.body = { error: { code: err.code || "INTERNAL_ERROR", message: err.message } };
    }
  }

  async delete(ctx: Context) {
    const id = ctx.params.id;
    const userId = ctx.state.userId as string;
    try {
      await serviceService.delete(id, userId);
      ctx.status = 204;
    } catch (e: unknown) {
      const err = e as { status?: number; code?: string; message?: string };
      ctx.status = err.status || 500;
      ctx.body = { error: { code: err.code || "INTERNAL_ERROR", message: err.message } };
    }
  }
}
