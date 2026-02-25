import Joi from "joi";

export const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().min(1).max(255).required()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

export const appointmentServiceSchema = Joi.object({
  name: Joi.string().min(1).max(255),
  description: Joi.string().allow("").optional(),
  price: Joi.number().integer().min(0),
  showTime: Joi.number().integer().min(0).optional(),
  order: Joi.number().integer().min(0).optional(),
  isRemove: Joi.boolean().optional(),
  isPublic: Joi.boolean().optional()
});

export const createServiceSchema = appointmentServiceSchema.fork(['name', 'price'], (schema) => schema.required());
export const updateServiceSchema = appointmentServiceSchema;

