import pool from "../db.js";

export const getGenres = async () => {
  const result = await pool.query("SELECT * FROM genres ORDER BY name ASC");
  return result.rows;
};

export const getGenreById = async (id) => {
  const result = await pool.query("SELECT * FROM genres WHERE id = $1", [id]);
  return result.rows[0];
};
