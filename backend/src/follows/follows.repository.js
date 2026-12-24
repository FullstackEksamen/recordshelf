import pool from "../db.js";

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
