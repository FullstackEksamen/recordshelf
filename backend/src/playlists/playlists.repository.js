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

export const getPlaylistById = async (id) => {
  const result = await pool.query(
    `
        SELECT p.id, p.name, p.created_at, p.user_id, u.display_name  
        FROM playlists p
        JOIN users u ON u.id = p.user_id
        WHERE p.public = true AND p.id = $1
    `,
    [id],
  );
  return result.rows[0];
};

export const getPlaylistTracks = async (playlistId) => {
  const result = await pool.query(
    `
        SELECT t.id, t.release_id, g.name AS genre, u.display_name AS artist, r.user_id AS artist_id, t.title, t.duration_sec, pt.position, pt.added_at
        FROM playlist_tracks pt
        JOIN tracks t ON t.id = pt.track_id
        JOIN genres g ON g.id = t.genre_id
        JOIN releases r ON r.id = t.release_id
        JOIN users u ON u.id = r.user_id
        WHERE pt.playlist_id = $1 AND t.public = true
        ORDER BY pt.position ASC
    `,
    [playlistId],
  );
  return result.rows;
};

export const updatePlaylist = async (id, data) => {
  const fields = [];
  const values = [];

  for (const [key, value] of Object.entries(data)) {
    values.push(value);
    fields.push(`${key} = $${values.length}`);
  }

  values.push(id);
  const sql = `
        UPDATE playlists
        SET ${fields.join(", ")}, updated_at = NOW()
        WHERE id = $${values.length}
        RETURNING *
    `;

  const result = await pool.query(sql, values);
  return result.rows[0];
};

export const deletePlaylist = async (id) => {
  const result = await pool.query(`DELETE FROM playlists WHERE id = $1 RETURNING *`, [id]);
  return result.rows[0];
};

export const addTrackToPlaylist = async (playlistId, trackId) => {
  const result = await pool.query(
    `
            INSERT INTO playlist_tracks (playlist_id, track_id, position)
            SELECT $1, $2::bigint, COALESCE(MAX(position), 0) + 1
            FROM playlist_tracks
            WHERE playlist_id = $1
            RETURNING *
        `,
    [playlistId, trackId],
  );
  return result.rows[0];
};

export const removeTrackFromPlaylist = async (playlistId, trackId) => {
  const result = await pool.query(
    `
            DELETE FROM playlist_tracks
            WHERE playlist_id = $1 AND track_id = $2
            RETURNING *
        `,
    [playlistId, trackId],
  );
  return result.rows[0];
};
