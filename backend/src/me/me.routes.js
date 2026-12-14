import express from "express";
import * as authControllers from "./auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", meControllers.getMe);
router.get("/likes", meControllers.getMeLikes);
router.get("/plays", meControllers.getMePlays);
router.get("/playlists", meControllers.getMePlaylists);
router.get("/feed", meControllers.getMeFeed);

export default router;
