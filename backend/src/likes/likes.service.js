import * as likesRepository from "./likes.repository.js";
import * as tracksService from "../tracks/tracks.service.js";
import HttpError from "../utils/HttpErrors.js";

export const createLike = async (trackId, userId) => {
  await tracksService.getTrackById(trackId);
  const createdLike = await likesRepository.createLike(trackId, userId);
  return createdLike;
};

export const deleteLike = async (trackId, userId) => {
  const deletedLike = await likesRepository.deleteLike(trackId, userId);
  if (!deletedLike) {
    throw new HttpError("Like not found", 404);
  }
  return deletedLike;
};
