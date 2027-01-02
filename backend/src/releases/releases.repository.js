import pool from "../db.js";

const SORT_COLUMNS = {
  created_at: "created_at",
  release_date: "release_date",
  title: "title",
};

export const getReleases = async (limit, sort, offset, search, order) => {
  const column = SORT_COLUMNS[sort];
  const checkedOrder = order === "asc" ? "ASC" : "DESC";
  const result = await pool.query(
    `
  SELECT r.id, r.user_id, u.display_name AS artist, r.title, r.type, r.release_date, r.cover_url, r.created_at 
  FROM releases r 
  JOIN users u ON u.id = r.user_id
  WHERE ($3::text IS NULL OR r.title ILIKE $3)
  ORDER BY ${column} ${checkedOrder} NULLS LAST, id ${checkedOrder}
  LIMIT $1 OFFSET $2
`,
    [limit, offset, search],
  );
  return result.rows;
};

export const getReleaseById = async (id) => {
  const result = await pool.query(
    `
      SELECT r.id, r.user_id, u.display_name AS artist, r.title, r.type, r.release_date, r.cover_url, r.created_at 
      FROM releases r 
      JOIN users u ON u.id = r.user_id
      WHERE r.id = $1
        `,
    [id],
  );
  return result.rows[0];
};

export const postRelease = async (data) => {
  const result = await pool.query(
    `
        INSERT INTO releases (user_id, title, type, release_date, cover_url) VALUES ($1, $2, $3, $4, $5) RETURNING *
        `,
    [data.user_id, data.title, data.type, data.release_date ?? null, data.cover_url ?? null],
  );
  return result.rows[0];
};

export const patchRelease = async (data, id, userId) => {
  const result = await pool.query(
    `
        UPDATE releases 
        SET title = coalesce($1, title), type = coalesce($2, type), release_date = coalesce($3, release_date), cover_url = coalesce($4, cover_url), updated_at = NOW()
        WHERE id = $5 AND user_id = $6 
        RETURNING *
        `,
    [data.title, data.type, data.release_date ?? null, data.cover_url ?? null, id, userId],
  );
  return result.rows[0];
};

export const deleteRelease = async (id, userId) => {
  const result = await pool.query(
    `
        DELETE FROM releases WHERE id = $1 AND user_id = $2
        `,
    [id, userId],
  );
  return result.rowCount > 0;
};

export const getReleaseTracks = async (id, userId) => {
  const result = await pool.query(
    `
        SELECT t.id, t.release_id, t.title, r.cover_url, r.title AS release_title, t.track_number, t.duration_sec,
          g.name AS genre,
          u.display_name AS artist, r.user_id AS artist_id
        FROM releases r
        JOIN tracks t ON t.release_id = r.id
        JOIN genres g ON g.id = t.genre_id
        JOIN users u ON u.id = r.user_id
        WHERE r.id = $1 AND (t.public = true OR u.id = $2 OR EXISTS (SELECT 1 FROM track_credits tc WHERE tc.track_id = t.id and user_id = $2))
        ORDER BY t.track_number
        `,
    [id, userId],
  );
  return result.rows;
};
