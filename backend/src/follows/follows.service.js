import * as followsRepository from "./follows.repository.js";
import * as usersRepository from "../users/users.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const createFollow = async (followerId, followedId) => {
  if (followerId === followedId) {
    throw new HttpError("You cannot follow yourself", 400);
  } // Virker her pga. zod har gjort begge til tal med coerce
  const createdFollow = await followsRepository.createFollow(followerId, followedId);
  return createdFollow;
};

export const deleteFollow = async (followerId, followedId) => {
  const deletedFollow = await followsRepository.deleteFollow(followerId, followedId);
  if (!deletedFollow) {
    throw new HttpError("You are not following this user", 404);
  }
  return deletedFollow;
};

export const getFollowers = async (userId) => {
  const user = await usersRepository.getUserById(userId);
  if (!user) {
    throw new HttpError("User not found", 404);
  }
  const followers = await followsRepository.getFollowers(userId);
  return followers;
};

export const getFollowing = async (userId) => {
  const user = await usersRepository.getUserById(userId);
  if (!user) {
    throw new HttpError("User not found", 404);
  }
  const following = await followsRepository.getFollowing(userId);
  return following;
};

export const getFeed = async (userId) => {
  const user = await usersRepository.getUserById(userId);
  if (!user) {
    throw new HttpError("User not found", 404);
  }
  const feed = await followsRepository.getFeed(userId);
  return feed;
};
