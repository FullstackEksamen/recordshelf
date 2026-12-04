import * as releasesService from "./releases.service.js";
import getQueryParams from "./dto/getreleases.dto.js";

export const getReleases = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  console.log(query);
  const releases = await releasesService.getReleases(query);
  res.status(200).json(releases);
};

// export const getReleasesById = async (req, res) => {
//   const id = req.params.id;
//   const track = await tracksService.getTrackById(id);
//   res.status(200).json(track);
// };
