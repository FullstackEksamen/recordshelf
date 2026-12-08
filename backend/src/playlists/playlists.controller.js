import * as playlistsService from "./playlists.service.js";
import addTrackDto from "./dto/addtrack.dto.js";
import createPlaylistDto from "./dto/createplaylist.dto.js";
import playlistTrackParams from "./dto/playlisttrackparams.dto.js";
import updatePlaylistDto from "./dto/updateplaylist.dto.js";
import idParam from "../utils/idparam.dto.js";

export const createPlaylist = async (req, res) => {
  const playlist = createPlaylistDto.parse(req.body);
  const createdPlaylist = await playlistsService.createPlaylist(playlist);
  res.status(201).json(createdPlaylist);
};

export const addTrackToPlaylist = async (req, res) => {
  const track = addTrackDto.parse(req.body);
  const trackId = track.track_id;
  const params = idParam.parse(req.params);
  const playlistId = params.id;
  const addedTrackToPlaylist = await playlistsService.addTrackToPlaylist(playlistId, trackId);
  res.status(201).json(addedTrackToPlaylist);
};

export const getPlaylistById = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const playlist = await playlistsService.getPlaylistById(id);
  res.status(200).json(playlist);
};

export const getPlaylistTracks = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const playlistTracks = await playlistsService.getPlaylistTracks(id);
  res.status(200).json(playlistTracks);
};

export const updatePlaylist = async (req, res) => {
  const params = idParam.parse(req.params);
  const data = updatePlaylistDto.parse(req.body);
  const playlistId = params.id;
  const updatedPlaylist = await playlistsService.updatePlaylist(playlistId, data);
  res.status(200).json(updatedPlaylist);
};

export const deletePlaylist = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  await playlistsService.deletePlaylist(id);
  res.status(204).send();
};

export const removeTrackFromPlaylist = async (req, res) => {
  const params = playlistTrackParams.parse(req.params);
  const playlistId = params.id;
  const trackId = params.trackId;
  await playlistsService.removeTrackFromPlaylist(playlistId, trackId);
  res.status(204).send();
};
