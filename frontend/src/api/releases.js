const API_URL = "http://localhost:3000/api";

export async function getRelease(id) {
  const response = await fetch(`${API_URL}/releases/${id}`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getReleases() {
  const response = await fetch(`${API_URL}/releases?sort=release_date&limit=10`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getReleaseTracks(id) {
  const response = await fetch(`${API_URL}/releases/${id}/tracks`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
