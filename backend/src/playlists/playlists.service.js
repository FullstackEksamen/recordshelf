import * as playlistsRepository from "./playlists.repository.js";
import * as tracksService from "../tracks/tracks.service.js";
import HttpError from "../utils/HttpErrors.js";

export const createPlaylist = async (data) => {
  const { user_id, name, public: isPublic } = data;
  const createdPlaylist = await playlistsRepository.createPlaylist(user_id, name, isPublic);
  return createdPlaylist;
};

export const getPlaylistById = async (id) => {
  const playlist = await playlistsRepository.getPlaylistById(id);
  if (!playlist) {
    throw new HttpError("Playlist not found", 404);
  }
  return playlist;
};

export const getPlaylistTracks = async (id) => {
  await getPlaylistById(id);
  const playlistTracks = await playlistsRepository.getPlaylistTracks(id);
  return playlistTracks;
};

export const updatePlaylist = async (id, data) => {
  if (Object.keys(data).length === 0) {
    throw new HttpError("No data provided for update", 400);
  }
  const updatedPlaylist = await playlistsRepository.updatePlaylist(id, data);
  if (!updatedPlaylist) {
    throw new HttpError("Playlist not found", 404);
  }
  return updatedPlaylist;
};

export const deletePlaylist = async (id) => {
  const deletedPlaylist = await playlistsRepository.deletePlaylist(id);
  if (!deletedPlaylist) {
    throw new HttpError("Playlist not found", 404);
  }
  return deletedPlaylist;
};

export const addTrackToPlaylist = async (playlistId, trackId) => {
  await tracksService.getTrackById(trackId);
  const addedTrackToPlaylist = await playlistsRepository.addTrackToPlaylist(playlistId, trackId);
  return addedTrackToPlaylist;
};

export const removeTrackFromPlaylist = async (playlistId, trackId) => {
  const removedTrackFromPlaylist = await playlistsRepository.removeTrackFromPlaylist(playlistId, trackId);
  if (!removedTrackFromPlaylist) {
    throw new HttpError("Track not found on playlist", 404);
  }
  return removedTrackFromPlaylist;
};
