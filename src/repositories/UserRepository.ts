import { User, UserCreationAttributes } from "../models/User";

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return await User.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User | null> {
    return await User.findByPk(id);
  }

  async create(data: UserCreationAttributes): Promise<User> {
    return await User.create(data);
  }
}
