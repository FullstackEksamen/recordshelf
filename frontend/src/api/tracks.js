const API_URL = "http://localhost:3000/api";

export async function getTracks(genreId) {
  let url = `${API_URL}/tracks`;
  if (genreId) {
    url = `${url}?genre=${genreId}`;
  }
  const response = await fetch(url);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
