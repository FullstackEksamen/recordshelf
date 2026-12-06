import express from "express";
import * as likesController from "./likes.controller.js";

const router = express.Router({ mergeParams: true });

router.post("/", likesController.createLike);

export default router;
