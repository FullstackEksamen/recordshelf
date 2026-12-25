import express from "express";
import * as releasesController from "./releases.controller.js";
import { optionalAuth, requireAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", releasesController.getReleases);
router.get("/:id", releasesController.getReleaseById);
router.post("/", requireAuth, releasesController.postRelease);
router.patch("/:id", requireAuth, releasesController.patchRelease);
router.delete("/:id", requireAuth, releasesController.deleteRelease);
router.get("/:id/tracks", optionalAuth, releasesController.getReleaseTracks);

export default router;
