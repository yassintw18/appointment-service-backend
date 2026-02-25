import { AppointmentServiceCreationAttributes } from "../models/AppointmentService";
import { AppointmentServiceRepository } from "../repositories/AppointmentServiceRepository";

const serviceRepository = new AppointmentServiceRepository();

export class AppointmentServiceService {
  async listPublic() {
    return await serviceRepository.findAllPublic();
  }

  async getPublic(id: string) {
    const service = await serviceRepository.findById(id);
    if (!service || !service.isPublic || service.isRemove) {
      throw { status: 404, code: "NOT_FOUND", message: "Service not found" };
    }
    return service;
  }

  async create(data: AppointmentServiceCreationAttributes, userId: string) {
    return await serviceRepository.create({
      ...data,
      shopId: userId
    });
  }

  async update(id: string, data: Partial<AppointmentServiceCreationAttributes>, userId: string) {
    const service = await serviceRepository.findById(id);
    if (!service) {
      throw { status: 404, code: "NOT_FOUND", message: "Service not found" };
    }
    if (service.shopId !== userId) {
      throw { status: 403, code: "FORBIDDEN", message: "No permission" };
    }
    return await service.update(data);
  }

  async delete(id: string, userId: string) {
    const service = await serviceRepository.findById(id);
    if (!service) {
      throw { status: 404, code: "NOT_FOUND", message: "Service not found" };
    }
    if (service.shopId !== userId) {
      throw { status: 403, code: "FORBIDDEN", message: "No permission" };
    }
    await service.update({ isRemove: true });
  }
}
