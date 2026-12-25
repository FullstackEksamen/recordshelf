import * as playlistsRepository from "./playlists.repository.js";
import * as tracksService from "../tracks/tracks.service.js";
import HttpError from "../utils/HttpErrors.js";

export const createPlaylist = async (data) => {
  const { user_id, name, public: isPublic } = data;
  const createdPlaylist = await playlistsRepository.createPlaylist(user_id, name, isPublic);
  return createdPlaylist;
};

export const getPlaylistById = async (id, userId) => {
  const playlist = await playlistsRepository.getPlaylistById(id, userId);
  if (!playlist) {
    throw new HttpError("Playlist not found", 404);
  }
  return playlist;
};

export const getPlaylistTracks = async (id, userId) => {
  await getPlaylistById(id, userId);
  const playlistTracks = await playlistsRepository.getPlaylistTracks(id, userId);
  return playlistTracks;
};

export const updatePlaylist = async (id, data, userId) => {
  if (Object.keys(data).length === 0) {
    throw new HttpError("No data provided for update", 400);
  }
  const updatedPlaylist = await playlistsRepository.updatePlaylist(id, data, userId);
  if (!updatedPlaylist) {
    throw new HttpError("Playlist not found", 404);
  }
  return updatedPlaylist;
};

export const deletePlaylist = async (id, userId) => {
  const deletedPlaylist = await playlistsRepository.deletePlaylist(id, userId);
  if (!deletedPlaylist) {
    throw new HttpError("Playlist not found", 404);
  }
  return deletedPlaylist;
};

export const addTrackToPlaylist = async (playlistId, trackId, userId) => {
  await tracksService.getTrackById(trackId, userId);
  const addedTrackToPlaylist = await playlistsRepository.addTrackToPlaylist(playlistId, trackId, userId);
  if (!addedTrackToPlaylist) throw new HttpError("Playlist not found", 404);
  return addedTrackToPlaylist;
};

export const removeTrackFromPlaylist = async (playlistId, trackId, userId) => {
  const removedTrackFromPlaylist = await playlistsRepository.removeTrackFromPlaylist(playlistId, trackId, userId);
  if (!removedTrackFromPlaylist) {
    throw new HttpError("Track not found on playlist", 404);
  }
  return removedTrackFromPlaylist;
};
