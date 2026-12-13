import * as likesService from "./likes.service.js";
import likeDto from "./dto/like.dto.js";
import likeParams from "./dto/likeparams.dto.js";
import idParam from "../utils/idparam.dto.js";

export const getLikesByUserId = async (req, res) => {
  const params = idParam.parse(req.params);
  const userId = params.id;
  const likes = await likesService.getLikesByUserId(userId);
  res.status(200).json(likes);
};

export const createLike = async (req, res) => {
  const like = likeDto.parse(req.body);
  const params = idParam.parse(req.params);
  const id = params.id;
  const createdLike = await likesService.createLike(id, like.user_id);
  res.status(201).json(createdLike);
};

export const deleteLike = async (req, res) => {
  const params = likeParams.parse(req.params);
  const id = params.id;
  const userId = params.userId;
  await likesService.deleteLike(id, userId);
  res.status(204).send();
};
