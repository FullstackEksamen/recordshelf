import express from "express";
import * as tracksController from "./tracks.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { optionalAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", tracksController.getTracks);
router.get("/:id", optionalAuth, tracksController.getTrackById);
router.post("/", requireAuth, tracksController.createTrack);
router.patch("/:id", requireAuth, tracksController.updateTrack);
router.delete("/:id", requireAuth, tracksController.deleteTrack);
// router.post("/:id/credits", tracksController.addTrackCredit);
// router.get("/:id/credits", tracksController.getTrackCredits);
// router.delete("/:id/credits/:userId/:role", tracksController.deleteTrackCredit);

export default router;
