import express from "express";
import * as followsController from "./follows.controller.js";

const router = express.Router({ mergeParams: true });

router.post("/followers", followsController.createFollow);
router.delete("/followers/:userId", followsController.deleteFollow);
router.get("/followers", followsController.getFollowers);
router.get("/follows", followsController.getFollowing);
router.get("/feed", followsController.getFeed);

export default router;
