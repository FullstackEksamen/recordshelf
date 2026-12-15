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
