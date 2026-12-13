import pool from "../db.js";

export const getLikesByUserId = async (userId) => {
  const result = await pool.query(
    `
      SELECT t.id, t.title, u.display_name AS artist, r.user_id AS artist_id,
       t.duration_sec, t.release_id, g.name AS genre, l.created_at AS liked_at
      FROM likes l
      JOIN tracks t ON t.id = l.track_id
      JOIN genres g ON g.id = t.genre_id
      JOIN releases r ON r.id = t.release_id
      JOIN users u ON u.id = r.user_id
      WHERE t.public = true AND l.user_id = $1
      ORDER BY liked_at DESC`,
    [userId],
  );
  return result.rows;
};

export const createLike = async (trackId, userId) => {
  const result = await pool.query(`INSERT INTO likes (user_id, track_id) VALUES ($1, $2) RETURNING *`, [userId, trackId]);
  return result.rows[0];
};

export const deleteLike = async (trackId, userId) => {
  const result = await pool.query(`DELETE FROM likes WHERE track_id = $1 AND user_id = $2 RETURNING *`, [trackId, userId]);
  return result.rows[0];
};
