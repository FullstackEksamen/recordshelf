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

export const getTrackById = async (id) => {
  const result = await pool.query(
    `SELECT t.id, t.title, t.release_id, r.user_id AS artist_id, t.duration_sec, g.name AS genre, u.display_name AS artist, r.title AS release_title, r.release_date, r.cover_url   
        FROM tracks t   
        JOIN genres g ON g.id = t.genre_id  
        JOIN releases r ON r.id = t.release_id
        JOIN users u ON u.id = r.user_id 
        WHERE t.public = true AND t.id = $1
    `,
    [id],
  );
  return result.rows[0];
};

export const createTrack = async (track) => {
  const { title, genre_id, release_id, duration_sec, track_number, public: isPublic } = track;
  const result = await pool.query(
    `INSERT INTO tracks (title, genre_id, release_id, duration_sec, track_number, public)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
    [title, genre_id, release_id, duration_sec, track_number, isPublic],
  );
  return result.rows[0];
};

export const updateTrack = async (id, data) => {
  const fields = [];
  const values = [];

  for (const [key, value] of Object.entries(data)) {
    values.push(value);
    fields.push(`${key} = $${values.length}`);
  }

  values.push(id);
  const sql = `
    UPDATE tracks
    SET ${fields.join(", ")}, updated_at = NOW()
    WHERE id = $${values.length}
    RETURNING *
  `;

  const result = await pool.query(sql, values);
  return result.rows[0];
};

export const deleteTrack = async (id) => {
  const result = await pool.query(`DELETE FROM tracks WHERE id = $1 RETURNING *`, [id]);
  return result.rows[0];
};
