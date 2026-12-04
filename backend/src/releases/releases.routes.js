import express from "express";
import * as releasesController from "./releases.controller.js";

const router = express.Router();

router.get("/", releasesController.getReleases);
router.get("/:id", releasesController.getReleaseById);
router.post("/", releasesController.postRelease);
router.patch("/:id", releasesController.patchRelease);
router.delete("/:id", releasesController.deleteRelease);
router.get("/:id/tracks", releasesController.getReleaseTracks);

export default router;
