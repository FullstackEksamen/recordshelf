import pool from "../db.js";

export const getUserById = async (id) => {
  const result = await pool.query(
    `
        SELECT id, display_name, username FROM users
        WHERE id = $1
        `,
    [id],
  );
  return result.rows[0];
};
