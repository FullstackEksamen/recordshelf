import express from "express";
import * as usersController from "./users.controller.js";

const router = express.Router();

router.get("/", usersController.getUsers);
router.get("/:id", usersController.getUserById);
router.get("/:id/playlists", usersController.getUserPlaylists);
router.get("/:id/releases", usersController.getUserReleases);
router.get("/:id/tracks", usersController.getUserTracks);
router.get("/:id/credits/tracks", usersController.getUserCreditedTracks);

export default router;
