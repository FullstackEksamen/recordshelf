import * as likesService from "./likes.service.js";
import idParam from "../utils/idparam.dto.js";

export const getLikesByUserId = async (req, res) => {
  const params = idParam.parse(req.params);
  const userId = params.id;
  const likes = await likesService.getLikesByUserId(userId);
  res.status(200).json(likes);
};
