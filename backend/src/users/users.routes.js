import express from "express";
import * as usersController from "./users.controller.js";
import { optionalAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", usersController.getUsers);
router.get("/:id", usersController.getUserById);
router.get("/:id/playlists", optionalAuth, usersController.getUserPlaylists);
router.get("/:id/releases", usersController.getUserReleases);
router.get("/:id/tracks", optionalAuth, usersController.getUserTracks);
router.get("/:id/credits/tracks", optionalAuth, usersController.getUserCreditedTracks);

export default router;
