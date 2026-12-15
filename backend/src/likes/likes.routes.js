import express from "express";
import * as likesController from "./likes.controller.js";

export const userLikesRouter = express.Router();
userLikesRouter.get("/users/:id/likes", likesController.getLikesByUserId);
