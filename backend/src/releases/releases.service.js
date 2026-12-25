import * as releasesRepository from "./releases.repository.js";
import HttpError from "../utils/HttpErrors.js";

export const getReleases = async ({ page, limit, sort, search, order }) => {
  const offset = (page - 1) * limit;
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

export const patchRelease = async (data, id, userId) => {
  if (Object.keys(data).length === 0) {
    throw new HttpError("No data provided for update", 400);
  }
  const release = await releasesRepository.patchRelease(data, id, userId);
  if (!release) throw new HttpError("Release not found", 404);
  return release;
};

export const deleteRelease = async (id, userId) => {
  const deleted = await releasesRepository.deleteRelease(id, userId);
  if (!deleted) throw new HttpError("Release not found", 404);
  return { message: "Release deleted" };
};

export const getReleaseTracks = async (id, userId) => {
  await getReleaseById(id);
  return releasesRepository.getReleaseTracks(id, userId);
};
