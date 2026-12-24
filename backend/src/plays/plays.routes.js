import express from "express";
import * as playsController from "./plays.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/tracks/:id/plays", requireAuth, playsController.createPlay);
router.get("/users/:id/plays", playsController.getPlaysByUserId);

export default router;
