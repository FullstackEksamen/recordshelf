import * as userServices from "./users.service.js";
import getQueryParams from "./dto/getuser.dto.js";

export const getUsers = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  const response = await userServices.getUsers(query);
  res.status(200).json(response);
};

export const getUserById = async (req, res) => {
  const response = await userServices.getUserById(req.params.id);
  res.status(200).json(response);
};

export const getUserPlaylists = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  const userId = req.user?.id;
  const response = await userServices.getUserPlaylists(req.params.id, query, userId);
  res.status(200).json(response);
};

export const getUserReleases = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  const response = await userServices.getUserReleases(req.params.id, query);
  res.status(200).json(response);
};

export const getUserTracks = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  const userId = req.user?.id;
  const response = await userServices.getUserTracks(req.params.id, query, userId);
  res.status(200).json(response);
};

export const getUserCreditedTracks = async (req, res) => {
  const query = getQueryParams.parse(req.query);
  const userId = req.user?.id;
  const response = await userServices.getUserCreditedTracks(req.params.id, query, userId);
  res.status(200).json(response);
};
