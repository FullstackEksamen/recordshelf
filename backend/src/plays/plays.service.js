import * as playsRepository from "./plays.repository.js";
import * as tracksService from "../tracks/tracks.service.js";
import * as usersRepository from "../users/users.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const createPlay = async (userId, trackId, msPlayed) => {
  await tracksService.getTrackById(trackId, userId);
  const play = await playsRepository.createPlay(userId, trackId, msPlayed);
  return play;
};

export const getPlaysByUserId = async (userId) => {
  const user = await usersRepository.getUserById(userId);
  if (!user) {
    throw new HttpError("User not found", 404);
  }
  const plays = await playsRepository.getPlaysByUserId(userId);
  return plays;
};
