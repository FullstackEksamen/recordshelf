import * as meRepository from "./me.repository.js";
import * as playsRepository from "../plays/plays.repository.js";
import * as tracksService from "../tracks/tracks.service.js";
import HttpError from "../utils/HttpErrors.js";

export const getMe = async (userId) => {
  const me = await meRepository.getMe(userId);
  if (!me) throw new HttpError("User not found", 404);
  return me;
};

export const updateMe = async (userId, userData) => {
  const updatedMe = await meRepository.updateMe(userId, userData);
  if (!updatedMe) throw new HttpError("User not found", 404);
  return updatedMe;
};

export const getMeLikes = async (userId, query) => {
  const offset = (query.page - 1) * query.limit;
  const meLikes = await meRepository.getMeLikes(userId, { ...query, offset });
  return meLikes;
};

export const getMePlays = async (userId, query) => {
  const offset = (query.page - 1) * query.limit;
  const mePlays = await meRepository.getMePlays(userId, { ...query, offset });
  return mePlays;
};

export const getMePlaylists = async (userId) => {
  const mePlaylists = await meRepository.getMePlaylists(userId);
  return mePlaylists;
};

export const createMeLike = async (trackId, userId) => {
  await tracksService.getTrackById(trackId, userId);
  const hasPlayed = await playsRepository.hasUserPlayedTrack(userId, trackId);
  if (!hasPlayed) {
    throw new HttpError("You cannot like a track, before you have played it", 403);
  }
  const createdLike = await meRepository.createMeLike(trackId, userId);
  return createdLike;
};

export const deleteMeLike = async (trackId, userId) => {
  const deletedLike = await meRepository.deleteMeLike(trackId, userId);
  if (!deletedLike) {
    throw new HttpError("Like not found", 404);
  }
  return deletedLike;
};

export const getMeFeed = async (userId) => {
  const me = await meRepository.getMe(userId);
  if (!me) {
    throw new HttpError("User not found", 404);
  }
  const feed = await meRepository.getMeFeed(userId);
  return feed;
};

export const createFollow = async (followerId, followedId) => {
  if (followerId === followedId) {
    throw new HttpError("You cannot follow yourself", 400);
  } // Virker her pga. zod har gjort begge til tal med coerce
  const createdFollow = await meRepository.createFollow(followerId, followedId);
  return createdFollow;
};

export const deleteFollow = async (followerId, followedId) => {
  const deletedFollow = await meRepository.deleteFollow(followerId, followedId);
  if (!deletedFollow) {
    throw new HttpError("You are not following this user", 404);
  }
  return deletedFollow;
};
