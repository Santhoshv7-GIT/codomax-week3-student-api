import "dotenv/config";
import { createApp } from "./app.js";
import { createPoolFromEnv, verifyDatabaseConnection } from "./config/db.js";
import { createMysqlStudentRepository } from "./repositories/studentRepository.js";

const PORT = Number(process.env.PORT || 5000);
const pool = createPoolFromEnv();
const repository = createMysqlStudentRepository(pool);
const app = createApp({
  repository,
  checkDb: () => verifyDatabaseConnection(pool),
});

async function startServer() {
  try {
    await verifyDatabaseConnection(pool);
    console.log("MySQL database connected successfully.");
  } catch (error) {
    console.error("Warning: MySQL connection check failed on startup:", error.message);
  }

  app.listen(PORT, () => {
    console.log(`Student Management API listening on http://localhost:${PORT}`);
  });
}

startServer();
