import { apiFetch } from "./fetch";

const API_URL = "/api";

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

export async function createRelease(data) {
  const response = await apiFetch(`${API_URL}/releases`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getReleaseTracks(id, loggetInd) {
  const hent = loggetInd ? apiFetch : fetch;
  const response = await hent(`${API_URL}/releases/${id}/tracks`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
