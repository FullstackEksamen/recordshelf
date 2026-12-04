import express from "express";
import * as releasesController from "./releases.controller.js";

const router = express.Router();

router.get("/", releasesController.getReleases);
// router.get("/:id", releasesController.getReleasesById);
// router.post("/", releasesController.createRelease);
// router.patch("/:id", releasesController.updateRelease);
// router.delete("/:id", releasesController.deleteRelease);
// router.get("/:id/tracks", releasesController.getReleaseTracks);

export default router;
