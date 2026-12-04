import * as releasesRepository from "./releases.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getReleases = async ({ page, limit, sort, search, order }) => {
  const offset = (page - 1) * limit;
  console.log(limit, sort, offset, search, order);
  const releases = await releasesRepository.getReleases(limit, sort, offset, search, order);
  return releases;
};

export const getReleaseById = async (id) => {
  const release = await releasesRepository.getReleaseById(id);
  if (!release) throw new HttpError("Release not found", 404);
  return release;
};

export const postRelease = async (data) => {
  const release = await releasesRepository.postRelease(data);
  return release;
};

export const patchRelease = async (data, id) => {
  const release = await releasesRepository.patchRelease(data, id);
  if (!release) throw new HttpError("Release not found", 404);
  return release;
};

export const deleteRelease = async (id) => {
  const deleted = await releasesRepository.deleteRelease(id);
  if (!deleted) throw new HttpError("Release not found", 404);
  return { message: "Release deleted" };
};

export const getReleaseTracks = async (id) => {
  const release = await releasesRepository.getReleaseTracks(id);
  if (!release) throw new HttpError("Release not found", 404);
  return release;
};
