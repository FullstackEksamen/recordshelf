import * as tracksRepository from "./tracks.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getTracks = async (genre, search) => {
  const tracks = await tracksRepository.getTracks(genre, search);
  return tracks;
};

export const getTrackById = async (id) => {
  const track = await tracksRepository.getTrackById(id);
  if (!track) {
    throw new HttpError("Track not found", 404);
  }
  return track;
};

export const createTrack = async (track) => {
    const createdTrack = await tracksRepository.createTrack(track);
    return createdTrack;
};