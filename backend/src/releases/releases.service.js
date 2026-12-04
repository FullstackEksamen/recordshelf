import * as releasesRepository from "./releases.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getReleases = async ({ page, limit, sort, search, order }) => {
  const offset = (page - 1) * limit;
  console.log(limit, sort, offset, search, order);
  const releases = await releasesRepository.getReleases(limit, sort, offset, search, order);
  return releases;
};
