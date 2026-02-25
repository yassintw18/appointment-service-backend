import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/UserRepository";
import { env } from "../config/env";
import { UserCreationAttributes } from "../models/User";

const userRepository = new UserRepository();

export class AuthService {
  async register(data: UserCreationAttributes) {
    const existing = await userRepository.findByEmail(data.email);
    if (existing) {
      throw { status: 409, code: "EMAIL_EXISTS", message: "Email already registered" };
    }

    const hashed = await bcrypt.hash(data.password, 10);
    const user = await userRepository.create({
      email: data.email,
      password: hashed,
      name: data.name
    });

    return {
      id: user.id,
      email: user.email,
      name: user.name
    };
  }

  async login(data: Pick<UserCreationAttributes, 'email' | 'password'>) {
    const user = await userRepository.findByEmail(data.email);
    if (!user) {
      throw { status: 401, code: "INVALID_CREDENTIALS", message: "Invalid email or password" };
    }

    const match = await bcrypt.compare(data.password, user.password);
    if (!match) {
      throw { status: 401, code: "INVALID_CREDENTIALS", message: "Invalid email or password" };
    }

    const token = jwt.sign({ userId: user.id }, env.jwtSecret, { expiresIn: "1h" });
    return { token };
  }
}
