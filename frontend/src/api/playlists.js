import { optionalApiFetch } from "./fetch";

const API_URL = "/api";

export async function getPlaylist(id) {
  const response = await optionalApiFetch(`${API_URL}/playlists/${id}`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getPlaylistTracks(id) {
  const response = await optionalApiFetch(`${API_URL}/playlists/${id}/tracks`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
