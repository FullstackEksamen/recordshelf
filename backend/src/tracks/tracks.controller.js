import * as tracksService from "./tracks.service.js";
import getTracksQuery from "./dto/gettracks.dto.js";
import idParam from "../utils/idparam.dto.js";

export const getTracks = async (req, res) => {
  const query = getTracksQuery.parse(req.query);
  const tracks = await tracksService.getTracks(query.genre, query.search);
  res.status(200).json(tracks);
};

export const getTrackById = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const track = await tracksService.getTrackById(id);
  res.status(200).json(track);
};
