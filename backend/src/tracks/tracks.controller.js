import * as tracksService from "./tracks.service.js";

export const getTracks = async (req, res) => {
  const tracks = await tracksService.getTracks(req.query.genre, req.query.search);
  res.status(200).json(tracks);
};

export const getTrackById = async (req, res) => {
  const id = req.params.id;
  const track = await tracksService.getTrackById(id);
  res.status(200).json(track);
};
