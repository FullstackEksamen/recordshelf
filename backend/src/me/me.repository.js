import pool from "../db.js";

export async function getMe(id) {
  const result = await pool.query(
    `
        SELECT u.id, u.username, u.display_name, u.city, u.bio, u.birth_date, (SELECT COUNT(f.follower_id) FROM follows f WHERE f.follower_id = u.id) AS following, (SELECT COUNT(f.followed_id) FROM follows f WHERE f.followed_id = u.id) AS followers FROM users u 
        WHERE u.id = $1 GROUP BY u.id;
        `,
    [id],
  );
  return result.rows[0];
}

export async function patchMe(userId, userData) {
  const result = await pool.query(
    `
        UPDATE users SET display_name = COALESCE($1, display_name), city = COALESCE($2, city), bio = COALESCE($3, bio), birth_date = COALESCE($4, birth_date) WHERE id = $5 RETURNING id, username, display_name, city, bio, birth_date
        `,
    [userData.display_name, userData.city, userData.bio, userData.birth_date, userId],
  );
}
