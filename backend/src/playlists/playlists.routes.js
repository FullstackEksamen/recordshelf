import express from "express";
import * as playlistsController from "./playlists.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", requireAuth, playlistsController.createPlaylist);
router.get("/:id", playlistsController.getPlaylistById);
router.patch("/:id", requireAuth, playlistsController.updatePlaylist);
router.delete("/:id", requireAuth, playlistsController.deletePlaylist);
router.get("/:id/tracks", playlistsController.getPlaylistTracks);
router.post("/:id/tracks", requireAuth, playlistsController.addTrackToPlaylist);
router.delete("/:id/tracks/:trackId", requireAuth, playlistsController.removeTrackFromPlaylist);

export default router;
