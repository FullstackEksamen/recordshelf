import * as likesRepository from "./likes.repository.js";
import * as playsRepository from "../plays/plays.repository.js";
import * as tracksService from "../tracks/tracks.service.js";
import * as usersRepository from "../users/users.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getLikesByUserId = async (userId) => {
  const user = await usersRepository.getUserById(userId);
  if (!user) {
    throw new HttpError("User not found", 404);
  }
  const likes = await likesRepository.getLikesByUserId(userId);
  return likes;
};

export const createLike = async (trackId, userId) => {
  await tracksService.getTrackById(trackId);
  const hasPlayed = await playsRepository.hasUserPlayedTrack(userId, trackId);
  if (!hasPlayed) {
    throw new HttpError("You cannot like a track, before you have played it", 403);
  }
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
