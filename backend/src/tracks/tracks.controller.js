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
  const track = await tracksService.getTrackById(id);
  res.status(200).json(track);
};

export const createTrack = async (req, res) => {
  const track = createTrackDto.parse(req.body);
  const createdTrack = await tracksService.createTrack(track);
  res.status(201).json(createdTrack);
};

export const updateTrack = async (req, res) => {
  const params = idParam.parse(req.params);
  const data = updateTrackDto.parse(req.body);
  const id = params.id;
  const updatedTrack = await tracksService.updateTrack(id, data);
  res.status(200).json(updatedTrack);
};

export const deleteTrack = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  await tracksService.deleteTrack(id);
  res.status(204).send();
};
