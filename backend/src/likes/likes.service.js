import * as likesRepository from "./likes.repository.js";
import HttpError from "../middleware/error.middleware.js";

export const createLike = async(trackId, userId) => {
    const createdLike = await likesRepository.createLike(trackId, userId)
    return createdLike;
}
