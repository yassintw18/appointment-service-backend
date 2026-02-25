import { User } from "../models/User";
import { AppointmentService } from "../models/AppointmentService";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

export async function seed() {
  try {
    // 1. Create a test user
    const hashed = await bcrypt.hash("password123", 10);
    const user = await User.create({
      id: uuidv4(),
      email: "test@example.com",
      password: hashed,
      name: "Test User"
    });

    console.log("Seed: User created");

    // 2. Create some services
    await AppointmentService.bulkCreate([
      {
        id: uuidv4(),
        name: "洗車服務",
        description: "基本洗車",
        price: 300,
        showTime: 30,
        order: 1,
        isPublic: true,
        isRemove: false,
        shopId: user.id
      },
      {
        id: uuidv4(),
        name: "翻譯服務",
        description: "中英文翻譯",
        price: 800,
        showTime: 60,
        order: 2,
        isPublic: true,
        isRemove: false,
        shopId: user.id
      },
      {
        id: uuidv4(),
        name: "旅遊服務",
        description: "花東旅遊",
        price: 2000,
        showTime: 120,
        order: 3,
        isPublic: false, // 私有服務
        isRemove: false,
        shopId: user.id
      }
    ]);

    console.log("Seed: AppointmentServices created");
    console.log("Seed completed successfully!");
  } catch (error) {
    console.error("Seed failed:", error);
  }
}
