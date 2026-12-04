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
  // Backtics for at kunne skrive over flere linjer. JOIN for at hente data for genre, user og release
};
