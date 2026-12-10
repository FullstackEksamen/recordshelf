import pool from "../db.js";

export const getGenres = async () => {
  const result = await pool.query(
    `
    SELECT g.id, g.name, CAST(COUNT(t.id) AS int) AS track_count FROM genres g
    LEFT JOIN tracks t ON t.genre_id = g.id AND t.public = true
    GROUP BY g.id
    ORDER BY track_count DESC, g.name ASC
    `,
  );
  return result.rows;
};

export const getGenreById = async (id) => {
  const result = await pool.query("SELECT * FROM genres WHERE id = $1", [id]);
  return result.rows[0];
};
