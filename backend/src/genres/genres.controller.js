import * as genresService from "./genres.service.js";

export const getGenres = async (req, res) => {
  const genres = await genresService.getGenres();
  res.status(200).json(genres);
};

export const getGenreById = async (req, res) => {
  const id = req.params.id;
  const genre = await genresService.getGenreById(id);
  res.status(200).json(genre);
};
