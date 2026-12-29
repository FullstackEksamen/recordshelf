import { apiFetch, optionalApiFetch } from "./fetch";

const API_URL = "/api";

export async function getUser(id) {
  const response = await fetch(`${API_URL}/users/${id}`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getUserFeed(id) {
  const response = await fetch(`${API_URL}/users/${id}/feed`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getUserReleases(id) {
  const response = await fetch(`${API_URL}/users/${id}/releases`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getUserPlaylists(id) {
  const response = await optionalApiFetch(`${API_URL}/users/${id}/playlists`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getUserPlays(id) {
  const response = await fetch(`${API_URL}/users/${id}/plays`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getMePlays() {
  const response = await apiFetch(`${API_URL}/me/plays`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getUserLikes(id) {
  const response = await fetch(`${API_URL}/users/${id}/likes`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getMeFeed() {
  const response = await apiFetch(`${API_URL}/me/feed`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getMeLikes() {
  const response = await apiFetch(`${API_URL}/me/likes`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}

export async function getMePlaylists() {
  const response = await apiFetch(`${API_URL}/me/playlists`);
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message);
  }
  return result;
}
