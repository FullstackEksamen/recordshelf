import pool from "../db.js";

export const createLike = async (trackId, userId) => {
  const result = await pool.query(`INSERT INTO likes (user_id, track_id) VALUES ($1, $2) RETURNING *`, [userId, trackId]);
  return result.rows[0];
};
