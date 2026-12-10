import * as genresService from "./genres.service.js";
import genreParamsDto from "./dto/genreparams.dto.js";

export const getGenres = async (req, res) => {
  const genres = await genresService.getGenres();
  res.status(200).json(genres);
};

export const getGenreById = async (req, res) => {
  const params = genreParamsDto.parse(req.params);
  const id = params.id;
  const genre = await genresService.getGenreById(id);
  res.status(200).json(genre);
};
