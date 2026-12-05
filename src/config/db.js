import mysql from "mysql2/promise";

export function createPoolFromEnv(env = process.env) {
  return mysql.createPool({
    host: env.DB_HOST || "localhost",
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER || "root",
    password: env.DB_PASSWORD || "",
    database: env.DB_NAME || "codomax_student_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });
}

export async function verifyDatabaseConnection(pool) {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
    return true;
  } finally {
    connection.release();
  }
}
