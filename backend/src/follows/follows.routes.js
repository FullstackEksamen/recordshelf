import express from "express";
import * as followsController from "./follows.controller.js";

const router = express.Router({ mergeParams: true });

router.get("/followers", followsController.getFollowers);
router.get("/follows", followsController.getFollowing);

export default router;
