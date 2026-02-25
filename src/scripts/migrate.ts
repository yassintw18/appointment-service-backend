import { sequelize } from "../config/database";
import { up as upUsers } from "../migrations/create_user";
import { up as upServices } from "../migrations/create_appointment";
import { seed } from "./seed";

async function run() {
  try {
    await sequelize.authenticate();
    const queryInterface = sequelize.getQueryInterface();

    console.log("Starting migrations...");
    await upUsers(queryInterface);
    await upServices(queryInterface);
    console.log("Migrations completed.");

    
    if (process.argv.includes("--seed")) {
      console.log("Starting seed...");
      await seed();
    }
    
    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error("Migration/Seed failed:", error);
    process.exit(1);
  }
}

run();

