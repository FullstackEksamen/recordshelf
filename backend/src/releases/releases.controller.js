import * as releasesService from "./releases.service.js";
import getQueryParams from "./dto/getreleases.dto.js";
import postReleaseDTO from "./dto/createreleases.dto.js";
import patchReleaseDto from "./dto/updatereleases.dto.js";

export const getReleases = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  console.log(query);
  const releases = await releasesService.getReleases(query);
  res.status(200).json(releases);
};

export const getReleaseById = async (req, res) => {
  const id = req.params.id;
  const release = await releasesService.getReleaseById(id);
  res.status(200).json(release);
};

export const postRelease = async (req, res) => {
  const data = postReleaseDTO.parse(req.body);
  const release = await releasesService.postRelease(data);
  res.status(201).json(release);
};

export const patchRelease = async (req, res) => {
  const data = patchReleaseDto.parse(req.body);
  const id = req.params.id;
  const release = await releasesService.patchRelease(data, id);
  res.status(200).json(release);
};

export const deleteRelease = async (req, res) => {
  const id = req.params.id;
  const release = await releasesService.deleteRelease(id);
  res.status(200).json(release);
};

export const getReleaseTracks = async (req, res) => {
  const id = req.params.id;
  const release = await releasesService.getReleaseTracks(id);
  res.status(200).json(release);
};
