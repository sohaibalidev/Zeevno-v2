import { pool } from "@/lib/db";

export async function getUserSessions(user_id) {
  const [rows] = await pool.query("SELECT * FROM sessions WHERE user_id = ?", [
    user_id,
  ]);
  return rows;
}

export async function revokeSession(token) {
  const [result] = await pool.query("DELETE FROM sessions WHERE token = ?", [
    token,
  ]);
  return result.affectedRows;
}

export async function revokeAllSessions(user_id) {
  const [result] = await pool.query("DELETE FROM sessions WHERE user_id = ?", [
    user_id,
  ]);
  return result.affectedRows;
}
