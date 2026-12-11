const API_URL = "http://localhost:3000/api";

export async function getGenres() {
  const response = await fetch(`${API_URL}/genres`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
