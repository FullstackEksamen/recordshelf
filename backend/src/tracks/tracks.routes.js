import express from "express";
import * as tracksController from "./tracks.controller.js";

const router = express.Router();

router.get("/", tracksController.getTracks);
router.get("/:id", tracksController.getTrackById);
// router.post("/", tracksController.createTrack);
// router.patch("/:id", tracksController.updateTrack);
// router.delete("/:id", tracksController.deleteTrack);
// router.post("/:id/credits", tracksController.addTrackCredit);
// router.get("/:id/credits", tracksController.getTrackCredits);
// router.delete("/:id/credits/:userId/:role", tracksController.deleteTrackCredit);

export default router;
