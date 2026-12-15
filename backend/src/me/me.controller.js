import idParam from "../utils/idparam.dto.js";
import updateMeDto from "./dto/updateme.dto.js";
import * as getMeDto from "./dto/getmequeryparams.dto.js";
import * as meService from "./me.services.js";

export const getMe = async (req, res) => {
  const userId = req.user.id;
  const me = await meService.getMe(userId);
  res.status(200).json(me);
};

export const updateMe = async (req, res) => {
  const userId = req.user.id;
  const userData = updateMeDto.parse(req.body);
  const updatedMe = await meService.updateMe(userId, userData);
  res.status(200).json(updatedMe);
};

export const getMeLikes = async (req, res) => {
  const userId = req.user.id;
  const query = getMeDto.getQueryParamsDto.parse(req.query);
  const meLikes = await meService.getMeLikes(userId, query);
  res.status(200).json(meLikes);
};

export const getMePlays = async (req, res) => {
  const userId = req.user.id;
  const query = getMeDto.getQueryParamsDto.parse(req.query);
  const mePlays = await meService.getMePlays(userId, query);
  res.status(200).json(mePlays);
};

export const getMePlaylists = async (req, res) => {
  const userId = req.user.id;
  const mePlaylists = await meService.getMePlaylists(userId);
  res.status(200).json(mePlaylists);
};

export const createMeLike = async (req, res) => {
  const userId = req.user.id;
  const params = idParam.parse(req.params);
  const id = params.id;
  const createdLike = await meService.createMeLike(id, userId);
  res.status(201).json(createdLike);
};

export const deleteMeLike = async (req, res) => {
  const userId = req.user.id;
  const params = idParam.parse(req.params);
  const id = params.id;
  await meService.deleteMeLike(id, userId);
  res.status(204).send();
};
