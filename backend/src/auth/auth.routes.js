import express from "express";
import * as authControllers from "./auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", authControllers.registerUser);
router.post("/login", authControllers.loginUser);
router.post("/refresh", requireAuth, authControllers.verifyRefresh);
router.post("/logout", authControllers.logoutUser);

export default router;
