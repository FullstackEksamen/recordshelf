const API_URL = "http://localhost:3000/api";

export async function getTracks(genreId, search) {
  const params = new URLSearchParams();
  if (genreId) {
    params.append("genre", genreId);
  }
  if (search) {
    params.append("search", search);
  }
  const url = `${API_URL}/tracks?${params}`;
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

export async function createPlay(trackId, userId, msPlayed) {
  const response = await fetch(`${API_URL}/tracks/${trackId}/plays`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id: userId, ms_played: msPlayed }),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function likeTrack(trackId, token) {
  const response = await fetch(`${API_URL}/me/likes/tracks/${trackId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
