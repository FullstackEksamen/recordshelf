import * as releasesService from "./releases.service.js";
import getQueryParams from "./dto/getreleases.dto.js";
import postReleaseDTO from "./dto/createreleases.dto.js";
import patchReleaseDto from "./dto/updatereleases.dto.js";
import idParam from "../utils/idparam.dto.js";

export const getReleases = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  const releases = await releasesService.getReleases(query);
  res.status(200).json(releases);
};

export const getReleaseById = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const release = await releasesService.getReleaseById(id);
  res.status(200).json(release);
};

export const postRelease = async (req, res) => {
  const data = postReleaseDTO.parse(req.body);
  data.user_id = req.user.id;
  const release = await releasesService.postRelease(data);
  res.status(201).json(release);
};

export const patchRelease = async (req, res) => {
  const params = idParam.parse(req.params);
  const data = patchReleaseDto.parse(req.body);
  const userId = req.user.id;
  const id = params.id;
  const release = await releasesService.patchRelease(data, id, userId);
  res.status(200).json(release);
};

export const deleteRelease = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const userId = req.user.id;
  await releasesService.deleteRelease(id, userId);
  res.status(204).send();
};

export const getReleaseTracks = async (req, res) => {
  const params = idParam.parse(req.params);
  const id = params.id;
  const userId = req.user?.id;
  const release = await releasesService.getReleaseTracks(id, userId);
  res.status(200).json(release);
};
