import pool from "../db.js";

export const getTracks = async (genre, search) => {
  let sql = `
SELECT t.id, t.release_id, r.user_id AS artist_id, t.title, t.duration_sec, g.name AS genre, u.display_name AS artist, r.title AS release_title, r.release_date, r.cover_url   
FROM tracks t
JOIN genres g ON g.id = t.genre_id
JOIN releases r ON r.id = t.release_id
JOIN users u ON u.id = r.user_id
WHERE t.public = true
`; // Backtics for at kunne skrive over flere linjer. JOIN for at hente data for genre, user og release

  const values = [];

  if (genre) {
    values.push(genre);
    sql += ` AND t.genre_id = $${values.length}`;
  }

  if (search) {
    values.push(`%${search}%`);
    sql += ` AND (t.title ILIKE $${values.length} OR u.display_name ILIKE $${values.length})`;
  }

  sql += ` ORDER BY r.release_date DESC NULLS LAST`;

  const result = await pool.query(sql, values);
  return result.rows;
};

export const getTrackById = async (id, userId) => {
  const result = await pool.query(
    `
    SELECT t.id, t.title, t.release_id, r.user_id AS artist_id, t.duration_sec, g.name AS genre, u.display_name AS artist, r.title AS release_title, r.release_date, r.cover_url   
        FROM tracks t   
        JOIN genres g ON g.id = t.genre_id  
        JOIN releases r ON r.id = t.release_id
        JOIN users u ON u.id = r.user_id 
        WHERE t.id = $1 AND (t.public = true OR u.id = $2 OR EXISTS (SELECT 1 FROM track_credits tc WHERE tc.track_id = t.id and user_id = $2))
    `,
    [id, userId],
  );
  return result.rows[0];
};

export const createTrack = async (track, userId) => {
  const { title, genre_id, release_id, duration_sec, track_number, public: isPublic } = track;
  const result = await pool.query(
    `INSERT INTO tracks (title, genre_id, release_id, duration_sec, track_number, public)
        SELECT $1, $2, r.id, $4, $5, $6
        FROM releases r
        WHERE r.id = $3 AND r.user_id = $7
        RETURNING *`,
    [title, genre_id, release_id, duration_sec, track_number, isPublic, userId],
  );
  return result.rows[0];
};

export const updateTrack = async (id, data, userId) => {
  const fields = [];
  const values = [];

  for (const [key, value] of Object.entries(data)) {
    values.push(value);
    fields.push(`${key} = $${values.length}`);
  }

  values.push(id);
  values.push(userId);
  const sql = `
    UPDATE tracks t
    SET ${fields.join(", ")}, updated_at = NOW()
    FROM releases r
    WHERE t.id = $${values.length - 1}
    AND r.id = t.release_id
    AND r.user_id = $${values.length}
    RETURNING t.*
  `;

  const result = await pool.query(sql, values);
  return result.rows[0];
};

export const deleteTrack = async (id, userId) => {
  const result = await pool.query(
    `DELETE FROM tracks t
    USING releases r
    WHERE t.release_id = r.id
    AND t.id = $1 AND r.user_id = $2
    RETURNING t.*`,
    [id, userId],
  );
  return result.rows[0];
};
