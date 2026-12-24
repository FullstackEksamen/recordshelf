import express from "express";
import * as meControllers from "./me.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", meControllers.getMe);
router.patch("/", meControllers.updateMe);
router.get("/likes", meControllers.getMeLikes);
router.post("/likes/tracks/:id", meControllers.createMeLike);
router.delete("/likes/tracks/:id", meControllers.deleteMeLike);
router.get("/plays", meControllers.getMePlays);
router.get("/playlists", meControllers.getMePlaylists);
router.get("/feed", meControllers.getMeFeed);
router.post("/follows/:id", meControllers.createFollow);
router.delete("/follows/:id", meControllers.deleteFollow);

export default router;
