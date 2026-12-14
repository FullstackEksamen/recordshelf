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

export async function createTrack(data) {
  const response = await fetch(`${API_URL}/tracks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data), //POST, application/json og JSON.stringify er de tre ting, en fetch skal have for at sende data.
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
