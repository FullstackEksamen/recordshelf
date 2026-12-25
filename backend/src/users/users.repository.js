import pool from "../db.js";

export const getUsers = async (limit, offset, search) => {
  console.log(search);
  const result = await pool.query(
    `
    SELECT u.id, u.username, u.display_name, u.city, u.bio, (SELECT COUNT(f.follower_id) FROM follows f WHERE f.follower_id = u.id) AS following, (SELECT COUNT(f.followed_id) FROM follows f WHERE f.followed_id = u.id) AS followers FROM users u
    WHERE ($3::text IS NULL OR u.display_name ILIKE $3)
    GROUP BY u.id
    ORDER BY u.id
    LIMIT $1 OFFSET $2;
    `,
    [limit, offset, search],
  );
  return result.rows;
};

export const getUserById = async (id) => {
  const result = await pool.query(
    `
    SELECT u.id, u.username, u.display_name, u.city, u.bio, (SELECT COUNT(f.follower_id) FROM follows f WHERE f.follower_id = u.id) AS following, (SELECT COUNT(f.followed_id) FROM follows f WHERE f.followed_id = u.id) AS followers FROM users u
	  WHERE u.id = $1 GROUP BY u.id;
        `,
    [id],
  );
  return result.rows[0];
};

// export const getUserFollowers = async (id) => {
//   const result = await pool.query(
//     `
//     SELECT f.follower_id, u.display_name FROM follows f
//     JOIN users u ON u.id = f.follower_id
//     WHERE followed_id = $1;
//     `,
//     [id],
//   );
//   return result.rows;
// };

// export const getUserFollowed = async (id) => {
//   const result = await pool.qurery(
//     `
//     SELECT f.followed_id, u.display_name FROM follows f
//     JOIN users u ON u.id = f.followed_id
//     WHERE follower_id = 9;
//     `,
//     [id],
//   );
//   return result.rows;
// };

export const getUserPlaylists = async (id, limit, offset, userId) => {
  const result = await pool.query(
    `
    SELECT p.id, p.name, p.created_at FROM users u
    JOIN playlists p ON p.user_id = u.id 
    WHERE u.id = $1 AND (p.public = TRUE OR u.id = $4)
    LIMIT $2 OFFSET $3;
    `,
    [id, limit, offset, userId],
  );
  return result.rows;
};

export const getUserReleases = async (id, limit, offset) => {
  const result = await pool.query(
    `
    SELECT r.id, r.title, r.type, r.release_date, r.cover_url, r.created_at FROM users u
    JOIN releases r ON u.id = r.user_id
    WHERE u.id = $1
    LIMIT $2 OFFSET $3;
    `,
    [id, limit, offset],
  );
  return result.rows;
};

export const getUserTracks = async (id, limit, offset, userId) => {
  const result = await pool.query(
    `
    SELECT u.display_name AS artist, t.id AS track_id, t.title, t.track_number, t.duration_sec, t.created_at, g.name AS genre FROM users u
    JOIN releases r ON r.user_id = u.id
    JOIN tracks t ON t.release_id = r.id
    JOIN genres g ON g.id = t.genre_id
    WHERE u.id = $1 AND (t.public = TRUE OR u.id = $4 OR EXISTS (SELECT 1 FROM track_credits tc WHERE tc.track_id = t.id and user_id = $4))
    LIMIT $2 OFFSET $3;
    `,
    [id, limit, offset, userId],
  );
  return result.rows;
};

export const getUserCreditedTracks = async (id, limit, offset, userId) => {
  const result = await pool.query(
    `
	  SELECT t.id AS track_id, t.title, t.track_number, t.duration_sec, t.created_at, g.name AS genre, ARRAY_AGG(tc.role ORDER BY tc.role) AS roles FROM track_credits tc
    JOIN tracks t ON t.id = tc.track_id 
    JOIN genres g on g.id = t.genre_id
    JOIN releases r ON r.id = t.release_id
    WHERE tc.user_id = $1 AND (t.public = TRUE OR r.user_id = $4 OR EXISTS (SELECT 1 FROM track_credits t_c WHERE t_c.track_id = t.id and user_id = $4))
	  GROUP BY t.id, g.id
    LIMIT $2 OFFSET $3;
    `,
    [id, limit, offset, userId],
  );
  return result.rows;
};
