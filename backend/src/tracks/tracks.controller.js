import * as tracksService from "./tracks.service.js";
import getTracksDto from "./dto/gettracks.dto.js";
import createTrackDto from "./dto/createtrack.dto.js";
import updateTrackDto from "./dto/updatetrack.dto.js";
import idParam from "../utils/idparam.dto.js";

export const getTracks = async (req, res) => {
  const query = getTracksDto.parse(req.query);
  const tracks = await tracksService.getTracks(query.genre, query.search);
  res.status(200).json(tracks);
};

export const getTrackById = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const userId = req.user?.id;
  const track = await tracksService.getTrackById(id, userId);
  res.status(200).json(track);
};

export const createTrack = async (req, res) => {
  const track = createTrackDto.parse(req.body);
  const userId = req.user.id;
  const createdTrack = await tracksService.createTrack(track, userId);
  res.status(201).json(createdTrack);
};

export const updateTrack = async (req, res) => {
  const params = idParam.parse(req.params);
  const data = updateTrackDto.parse(req.body);
  const id = params.id;
  const userId = req.user.id;
  const updatedTrack = await tracksService.updateTrack(id, data, userId);
  res.status(200).json(updatedTrack);
};

export const deleteTrack = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const userId = req.user.id;
  await tracksService.deleteTrack(id, userId);
  res.status(204).send();
};
