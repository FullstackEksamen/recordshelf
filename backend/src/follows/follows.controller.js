import * as followsService from "./follows.service.js";
import followDto from "./dto/follow.dto.js";
import followParams from "./dto/followparams.dto.js";
import idParam from "../utils/idparam.dto.js";

export const createFollow = async (req, res) => {
  const body = followDto.parse(req.body);
  const followerId = body.user_id;
  const params = idParam.parse(req.params);
  const followedId = params.id;
  const createdFollow = await followsService.createFollow(followerId, followedId);
  res.status(201).json(createdFollow);
};

export const deleteFollow = async (req, res) => {
  const params = followParams.parse(req.params);
  const followerId = params.userId;
  const followedId = params.id;
  await followsService.deleteFollow(followerId, followedId);
  res.status(204).send();
};

export const getFollowers = async (req, res) => {
  const params = idParam.parse(req.params);
  const userId = params.id;
  const followers = await followsService.getFollowers(userId);
  res.status(200).json(followers);
};

export const getFollowing = async (req, res) => {
  const params = idParam.parse(req.params);
  const userId = params.id;
  const following = await followsService.getFollowing(userId);
  res.status(200).json(following);
};

export const getFeed = async (req, res) => {
  const params = idParam.parse(req.params);
  const userId = params.id;
  const feed = await followsService.getFeed(userId);
  res.status(200).json(feed);
};

