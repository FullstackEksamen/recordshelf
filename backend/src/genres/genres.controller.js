import * as genresService from "./genres.service.js";
import idParam from "../utils/idparam.dto.js";

export const getGenres = async (req, res) => {
  const genres = await genresService.getGenres();
  res.status(200).json(genres);
};

export const getGenreById = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const genre = await genresService.getGenreById(id);
  res.status(200).json(genre);
};
