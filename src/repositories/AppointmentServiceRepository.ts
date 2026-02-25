import { AppointmentService, AppointmentServiceCreationAttributes } from "../models/AppointmentService";

export class AppointmentServiceRepository {
  async findAllPublic(): Promise<AppointmentService[]> {
    return await AppointmentService.findAll({
      where: { isPublic: true, isRemove: false }
    });
  }

  async findById(id: string): Promise<AppointmentService | null> {
    return await AppointmentService.findByPk(id);
  }

  async create(data: AppointmentServiceCreationAttributes): Promise<AppointmentService> {
    return await AppointmentService.create(data);
  }

  async update(id: string, data: Partial<AppointmentServiceCreationAttributes>): Promise<AppointmentService | null> {
    const service = await this.findById(id);
    if (!service) return null;
    return await service.update(data);
  }
}
