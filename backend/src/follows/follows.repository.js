import pool from "../db.js";

export const createFollow = async (followerId, followedId) => {
  const result = await pool.query(`INSERT INTO follows (follower_id, followed_id) VALUES ($1, $2) RETURNING *`, [followerId, followedId]);
  return result.rows[0];
};

export const deleteFollow = async (followerId, followedId) => {
  const result = await pool.query(`DELETE FROM follows WHERE follower_id = $1 AND followed_id = $2 RETURNING *`, [followerId, followedId]);
  return result.rows[0];
};

export const getFollowers = async (userId) => {
  const result = await pool.query(
    `SELECT u.id, u.username, u.display_name 
    FROM follows f
    JOIN users u ON u.id = f.follower_id
    WHERE f.followed_id = $1
    ORDER BY f.created_at DESC`,
    [userId],
  );
  return result.rows;
};

export const getFollowing = async (userId) => {
  const result = await pool.query(
    `SELECT u.id, u.username, u.display_name
        FROM follows f
        JOIN users u ON u.id = f.followed_id
        WHERE f.follower_id = $1
        ORDER BY f.created_at DESC`,
    [userId],
  );
  return result.rows;
};
