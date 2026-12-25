import * as tracksRepository from "./tracks.repository.js";
import HttpError from "../utils/HttpErrors.js";
import { getReleaseById } from "../releases/releases.service.js";

export const getTracks = async (genre, search) => {
  const tracks = await tracksRepository.getTracks(genre, search);
  return tracks;
};

export const getTrackById = async (id, userId) => {
  const track = await tracksRepository.getTrackById(id, userId);
  if (!track) {
    throw new HttpError("Track not found", 404);
  }
  return track;
};

export const createTrack = async (track, userId) => {
  const createdTrack = await tracksRepository.createTrack(track, userId);
  if (!createdTrack) throw new HttpError("Release not found", 404);
  return createdTrack;
};

export const updateTrack = async (id, data, userId) => {
  if (Object.keys(data).length === 0) {
    throw new HttpError("No data provided for update", 400);
  }
  if (data.release_id) {
    const release = await getReleaseById(data.release_id);
    if (Number(release.user_id) !== userId) throw new HttpError("You do not own that realease", 403);
  }
  const updatedTrack = await tracksRepository.updateTrack(id, data, userId);
  if (!updatedTrack) {
    throw new HttpError("Track not found", 404);
  }
  return updatedTrack;
};

export const deleteTrack = async (id, userId) => {
  const deletedTrack = await tracksRepository.deleteTrack(id, userId);
  if (!deletedTrack) {
    throw new HttpError("Track not found", 404);
  }
  return deletedTrack;
};
