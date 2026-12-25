import express from "express";
import * as playlistsController from "./playlists.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { optionalAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", requireAuth, playlistsController.createPlaylist);
router.get("/:id", optionalAuth, playlistsController.getPlaylistById);
router.patch("/:id", requireAuth, playlistsController.updatePlaylist);
router.delete("/:id", requireAuth, playlistsController.deletePlaylist);
router.get("/:id/tracks", optionalAuth, playlistsController.getPlaylistTracks);
router.post("/:id/tracks", requireAuth, playlistsController.addTrackToPlaylist);
router.delete("/:id/tracks/:trackId", requireAuth, playlistsController.removeTrackFromPlaylist);

export default router;
