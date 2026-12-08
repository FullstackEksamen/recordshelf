import express from "express";
import * as playlistsController from "./playlists.controller.js";

const router = express.Router();

router.post("/", playlistsController.createPlaylist);
router.get("/:id", playlistsController.getPlaylistById);
router.patch("/:id", playlistsController.updatePlaylist);
router.delete("/:id", playlistsController.deletePlaylist);
router.get("/:id/tracks", playlistsController.getPlaylistTracks);
router.post("/:id/tracks", playlistsController.addTrackToPlaylist);
router.delete("/:id/tracks/:trackId", playlistsController.removeTrackFromPlaylist);

export default router;
