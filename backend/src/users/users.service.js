import * as usersRepository from "./users.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getUsers = async (query) => {
  const offset = (query.page - 1) * query.limit;
  const users = await usersRepository.getUsers(query.limit, offset, query.search);
  return users;
};

export const getUserById = async (id) => {
  const user = await usersRepository.getUserById(id);
  if (!user) throw new HttpError("User not found", 404);
  return user;
};

export const getUserPlaylists = async (id, query, userId) => {
  const offset = (query.page - 1) * query.limit;
  const userPlaylists = await usersRepository.getUserPlaylists(id, query.limit, offset, userId);
  if (!userPlaylists) throw new HttpError("User not found", 404);
  return userPlaylists;
};

export const getUserReleases = async (id, query) => {
  const offset = (query.page - 1) * query.limit;
  const userReleases = await usersRepository.getUserReleases(id, query.limit, offset);
  if (!userReleases) throw new HttpError("User not found", 404);
  return userReleases;
};

export const getUserTracks = async (id, query, userId) => {
  const offset = (query.page - 1) * query.limit;
  const userTracks = await usersRepository.getUserTracks(id, query.limit, offset, userId);
  if (!userTracks) throw new HttpError("User not found", 404);
  return userTracks;
};

export const getUserCreditedTracks = async (id, query, userId) => {
  const offset = (query.page - 1) * query.limit;
  const userCreditedTracks = await usersRepository.getUserCreditedTracks(id, query.limit, offset, userId);
  if (!userCreditedTracks) throw new HttpError("User not found", 404);
  return userCreditedTracks;
};
