import * as genresRepository from "./genres.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getGenres = async () => {
  const genres = await genresRepository.getGenres();
  return genres;
};

export const getGenreById = async (id) => {
  const genre = await genresRepository.getGenreById(id);
  if (!genre) {
    throw new HttpError("Genre not found", 404);
  }
  return genre;
};
