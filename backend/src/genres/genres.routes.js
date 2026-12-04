import express from "express";
import { getGenres, getGenreById } from "./genres.controller.js";

const router = express.Router();

router.get("/", getGenres);
router.get("/:id", getGenreById);

export default router;
