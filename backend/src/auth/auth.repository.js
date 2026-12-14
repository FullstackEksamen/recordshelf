import pool from "../db.js";

// Registering logic

export async function registerUser(username, password_hash, display_name, city, bio, birth_date) {
  const result = await pool.query(
    `
    INSERT INTO users (username, password, display_name, city, bio, birth_date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, username, display_name, city, bio, birth_date
    `,
    [username, password_hash, display_name, city, bio, birth_date],
  );
  return result.rows[0];
}

// Login logic
export async function getUserByUsername(username) {
  const result = await pool.query(
    `
        SELECT id, password FROM users WHERE username = $1
        `,
    [username],
  );
  return result.rows[0];
}

// Refresh logic

export async function issueRefresh(token, userId, familyId) {
  const result = await pool.query(
    `
        INSERT INTO refresh_tokens (user_id, token_hash, family_id, expires_at) VALUES ($1, $2, $3, now() + interval '7 days') RETURNING id, expires_at
        `,
    [userId, token, familyId],
  );
  return result.rows[0];
}

export async function getRefresh(token) {
  const result = await pool.query(
    `
        SELECT id, user_id, family_id, expires_at, revoked_at FROM refresh_tokens WHERE token_hash = $1
        `,
    [token],
  );
  return result.rows[0];
}

export async function revokeToken(id) {
  const result = await pool.query(
    `
        UPDATE refresh_tokens SET revoked_at = now() WHERE id = $1
        `,
    [id],
  );
  return result.rowCount === 1;
}

export async function revokeFamily(familyId) {
  const result = await pool.query(
    `
        UPDATE refresh_tokens SET revoked_at = now() WHERE family_id = $1 AND revoked_at IS NULL
        `,
    [familyId],
  );
  return result.rowCount;
}
