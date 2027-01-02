import pool from "../db.js";

export async function getMe(id) {
  const result = await pool.query(
    `
        SELECT u.id, u.username, u.display_name, u.city, u.bio, u.birth_date, u.created_at, (SELECT COUNT(f.follower_id) FROM follows f WHERE f.follower_id = u.id) AS following, (SELECT COUNT(f.followed_id) FROM follows f WHERE f.followed_id = u.id) AS followers FROM users u 
        WHERE u.id = $1
        `,
    [id],
  );
  return result.rows[0];
}

export async function updateMe(userId, userData) {
  const result = await pool.query(
    `
        UPDATE users SET display_name = COALESCE($1, display_name), city = COALESCE($2, city), bio = COALESCE($3, bio), birth_date = COALESCE($4, birth_date) WHERE id = $5 RETURNING id, username, display_name, city, bio, birth_date
        `,
    [userData.display_name, userData.city, userData.bio, userData.birth_date, userId],
  );
  return result.rows[0];
}

const SORT_COLUMNS = {
  artist: "artists.display_name",
  title: "t.title",
  genre: "g.name",
};

const LIKES_SORT = { ...SORT_COLUMNS, interacted_at: "l.created_at" };
const PLAYS_SORT = { ...SORT_COLUMNS, interacted_at: "p.played_at" };

export async function getMeLikes(id, { limit, offset, sort, search, order }) {
  const column = LIKES_SORT[sort];
  const checkedOrder = order === "asc" ? "ASC" : "DESC";
  const result = await pool.query(
    `
        SELECT artists.id AS artist_id, r.cover_url, artists.display_name AS artist, t.id, t.title AS track_title, t.duration_sec, t.created_at AS track_created_at, l.created_at AS liked_at, r.id AS release_id, r.title AS release_title, g.name AS genre FROM likes l
        JOIN tracks t ON t.id = l.track_id
        JOIN genres g ON g.id = t.genre_id
        JOIN releases r ON r.id = t.release_id
        JOIN users artists ON artists.id = r.user_id 
        WHERE l.user_id = $1 AND ($4::text IS NULL OR r.title ILIKE $4 OR artists.display_name ILIKE $4 OR t.title ILIKE $4)
        ORDER BY ${column} ${checkedOrder} NULLS LAST, t.id ${checkedOrder}
        LIMIT $2 OFFSET $3
        `,
    [id, limit, offset, search],
  );
  return result.rows;
}

export async function getMePlays(id, { limit, offset, sort, search, order }) {
  const column = PLAYS_SORT[sort];
  const checkedOrder = order === "asc" ? "ASC" : "DESC";
  const result = await pool.query(
    `
        SELECT artists.id AS artist_id, artists.display_name AS artist, t.id, t.title, t.duration_sec, t.created_at AS track_created_at, p.played_at AS played_at, r.id AS release_id, r.cover_url, r.title AS release_title, g.name AS genre, p.id AS play_id FROM plays p
        JOIN tracks t ON t.id = p.track_id
        JOIN genres g ON g.id = t.genre_id
        JOIN releases r ON r.id = t.release_id
        JOIN users artists ON artists.id = r.user_id 
        WHERE p.user_id = $1 AND ($4::text IS NULL OR r.title ILIKE $4 OR artists.display_name ILIKE $4 OR t.title ILIKE $4)
        ORDER BY ${column} ${checkedOrder} NULLS LAST, t.id ${checkedOrder}
        LIMIT $2 OFFSET $3
        `,
    [id, limit, offset, search],
  );
  return result.rows;
}

export async function getMePlaylists(id) {
  const result = await pool.query(
    `
        SELECT id, name, public, created_at, updated_at FROM playlists p
        WHERE user_id = $1
        `,
    [id],
  );
  return result.rows;
}

export const createMeLike = async (trackId, userId) => {
  const result = await pool.query(`INSERT INTO likes (user_id, track_id) VALUES ($1, $2) RETURNING *`, [userId, trackId]);
  return result.rows[0];
};

export const deleteMeLike = async (trackId, userId) => {
  const result = await pool.query(`DELETE FROM likes WHERE track_id = $1 AND user_id = $2 RETURNING *`, [trackId, userId]);
  return result.rows[0];
};

export const getMeFeed = async (userId) => {
  const result = await pool.query(
    `
      SELECT t.id, t.title, u.display_name AS artist,r.cover_url, r.title AS release_title, r.user_id AS artist_id,
      t.duration_sec, t.release_id, g.name AS genre, t.created_at
      FROM follows f
      JOIN releases r ON r.user_id = f.followed_id
      JOIN tracks t ON t.release_id = r.id
      JOIN genres g ON g.id = t.genre_id
      JOIN users u ON u.id = r.user_id
      WHERE f.follower_id = $1 AND t.public = true
      ORDER BY t.created_at DESC
      LIMIT 20
    `,
    [userId],
  );
  return result.rows;
};

export const createFollow = async (followerId, followedId) => {
  const result = await pool.query(`INSERT INTO follows (follower_id, followed_id) VALUES ($1, $2) RETURNING *`, [followerId, followedId]);
  return result.rows[0];
};

export const deleteFollow = async (followerId, followedId) => {
  const result = await pool.query(`DELETE FROM follows WHERE follower_id = $1 AND followed_id = $2 RETURNING *`, [followerId, followedId]);
  return result.rows[0];
};
