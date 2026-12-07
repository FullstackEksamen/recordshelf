import express from "express";
import * as likesController from "./likes.controller.js";

const router = express.Router({ mergeParams: true });

router.post("/", likesController.createLike);
router.delete("/:userId", likesController.deleteLike);

export default router;
