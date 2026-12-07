import * as playsService from "./plays.service.js";
import playDto from "./dto/playDto.dto.js";
import idParam from "../utils/idparam.dto.js";

export const createPlay = async (req, res) => {
  const play = playDto.parse(req.body);
  const params = idParam.parse(req.params);
  const trackId = params.id;
  const userId = play.user_id;
  const msPlayed = play.ms_played;
  const createdPlay = await playsService.createPlay(userId, trackId, msPlayed);
  res.status(201).json(createdPlay);
};

export const getPlaysByUserId = async (req, res) => {
  const params = idParam.parse(req.params);
  const userId = params.id;
  const plays = await playsService.getPlaysByUserId(userId);
  res.status(200).json(plays);
};
