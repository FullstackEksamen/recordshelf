import pool from "../db.js";

export const createPlaylist = async (userId, name, isPublic) => {
  const result = await pool.query(
    `
        INSERT INTO playlists (user_id, name, public)
        VALUES ($1, $2, $3)
        RETURNING *
    `,
    [userId, name, isPublic],
  );
  return result.rows[0];
};

export const getPlaylistById = async (id, userId) => {
  const result = await pool.query(
    `
        SELECT p.id, p.name, p.created_at, p.user_id, u.display_name  
        FROM playlists p
        JOIN users u ON u.id = p.user_id
        WHERE p.id = $1 AND (p.public = true OR u.id = $2)
    `,
    [id, userId],
  );
  return result.rows[0];
};

export const getPlaylistTracks = async (playlistId, userId) => {
  const result = await pool.query(
    `
        SELECT t.id, t.release_id, g.name AS genre, u.display_name AS artist, r.cover_url, r.title AS release_title,e r.user_id AS artist_id, t.title, t.duration_sec, pt.position, pt.added_at
        FROM playlist_tracks pt
        JOIN tracks t ON t.id = pt.track_id
        JOIN genres g ON g.id = t.genre_id
        JOIN releases r ON r.id = t.release_id
        JOIN users u ON u.id = r.user_id
        WHERE pt.playlist_id = $1 AND (t.public = true OR r.user_id = $2 OR EXISTS (SELECT 1 FROM track_credits tc WHERE tc.track_id = t.id and user_id = $2))
        ORDER BY pt.position ASC
    `,
    [playlistId, userId],
  );
  return result.rows;
};

export const updatePlaylist = async (id, data, userId) => {
  const fields = [];
  const values = [];

  for (const [key, value] of Object.entries(data)) {
    values.push(value);
    fields.push(`${key} = $${values.length}`);
  }

  values.push(id);
  values.push(userId);
  const sql = `
        UPDATE playlists
        SET ${fields.join(", ")}, updated_at = NOW()
        WHERE id = $${values.length - 1} AND user_id = $${values.length}
        RETURNING *
    `;

  const result = await pool.query(sql, values);
  return result.rows[0];
};

export const deletePlaylist = async (id, userId) => {
  const result = await pool.query(`DELETE FROM playlists WHERE id = $1 AND user_id = $2 RETURNING *`, [id, userId]);
  return result.rows[0];
};

export const addTrackToPlaylist = async (playlistId, trackId, userId) => {
  const result = await pool.query(
    `
            INSERT INTO playlist_tracks (playlist_id, track_id, position)
            SELECT p.id, $2::bigint, COALESCE((SELECT MAX(position) FROM playlist_tracks WHERE playlist_id = p.id), 0) + 1
            FROM playlists p
            WHERE p.id = $1 AND user_id = $3
            RETURNING *
        `,
    [playlistId, trackId, userId],
  );
  return result.rows[0];
};

export const removeTrackFromPlaylist = async (playlistId, trackId, userId) => {
  const result = await pool.query(
    `
            DELETE FROM playlist_tracks pt
            USING playlists p 
            WHERE p.id = pt.playlist_id 
            AND pt.playlist_id = $1 AND pt.track_id = $2 AND p.user_id = $3
            RETURNING pt.*
        `,
    [playlistId, trackId, userId],
  );
  return result.rows[0];
};
