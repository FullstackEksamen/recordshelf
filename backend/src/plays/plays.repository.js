import pool from "../db.js";

export const createPlay = async (userId, trackId, msPlayed) => {
  const result = await pool.query(`INSERT INTO plays (user_id, track_id, ms_played) VALUES ($1, $2, $3) RETURNING *`, [userId, trackId, msPlayed]);
  return result.rows[0];
};

export const getPlaysByUserId = async (userId) => {
  const result = await pool.query(
    `SELECT p.id, p.played_at, p.ms_played, t.id AS track_id, t.title 
        FROM plays p
        JOIN tracks t ON p.track_id = t.id
        WHERE t.public = true AND p.user_id = $1 
        ORDER BY p.played_at DESC
        LIMIT 20`,
    [userId],
  );
  return result.rows;
};

export const hasUserPlayedTrack = async (userId, trackId) => {
  const result = await pool.query(
    `
    SELECT EXISTS (SELECT 1 FROM plays WHERE user_id = $1 and track_id = $2) AS has_played
    `, [userId, trackId]
  )
  return result.rows[0].has_played;
}