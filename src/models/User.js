import { pool } from '@/lib/db';

export async function getAllUsers() {
  const [rows] = await pool.query('SELECT * FROM users');
  return rows ?? null;
}

export async function getUserById(id) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0] ?? null;
}

export async function getUserByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [
    email,
  ]);
  return rows[0] ?? null;
}

export async function createUser({
  email,
  password,
  role,
  verification_token,
  token_expires_at,
}) {
  const [result] = await pool.query(
    'INSERT INTO users (email, password, role, token_expires_at, verification_token) VALUES (?, ?, ?, ?, ?)',
    [email, password, role, token_expires_at, verification_token]
  );
  return result.insertId;
}

export async function updateUser(
  id,
  { name, password, phone, is_verified, verification_token, token_expires_at }
) {
  const [result] = await pool.query(
    `UPDATE users
     SET name = ?, password = ?,  phone = ?, is_verified = ?, verification_token = ?, token_expires_at = ?,
     WHERE id = ?`,
    [
      name,
      password,
      phone,
      is_verified,
      verification_token,
      token_expires_at,
      id,
    ]
  );
  return result.affectedRows;
}
