import * as tracksRepository from "./tracks.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getTracks = async () => {
  const tracks = await tracksRepository.getTracks();
  return tracks;
};

export const getTrackById = async (id) => {
  const track = await tracksRepository.getTrackById(id);
  if (!track) {
    throw new HttpError("Track not found", 404);
  }
  return track;
};
