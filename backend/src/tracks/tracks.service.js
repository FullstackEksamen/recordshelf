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

export const updateTrack = async (id, data) => {
  if (Object.keys(data).length === 0) {
    throw new HttpError("No data provided for update", 400);
  }
  const updatedTrack = await tracksRepository.updateTrack(id, data);
  if (!updatedTrack) {
    throw new HttpError("Track not found", 404);
  }
  return updatedTrack;
};

export const deleteTrack = async (id) => {
  const deletedTrack = await tracksRepository.deleteTrack(id);
  if (!deletedTrack) {
    throw new HttpError("Track not found", 404);
  }
  return deletedTrack;
};
