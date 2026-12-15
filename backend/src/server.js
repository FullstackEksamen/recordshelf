import "dotenv/config";
import express from "express";
import cors from "cors";
import errorHandler from "./middleware/error.middleware.js";
import pool from "./db.js";
import genresRouter from "./genres/genres.routes.js";
import tracksRouter from "./tracks/tracks.routes.js";
import releasesRouter from "./releases/releases.routes.js";
import { userLikesRouter } from "./likes/likes.routes.js";
import followsRouter from "./follows/follows.routes.js";
import playsRouter from "./plays/plays.routes.js";
import usersRouter from "./users/users.routes.js";
import playlistsRouter from "./playlists/playlists.routes.js";
import authRouter from "./auth/auth.routes.js";
import meRouter from "./me/me.routes.js";
import cookieParser from "cookie-parser";

const app = express();
app.use(express.json());
app.use(cors());
app.use(cookieParser());

// Routes her når de er bygget
app.use("/api/genres", genresRouter);
app.use("/api/tracks", tracksRouter);
app.use("/api/releases", releasesRouter);
app.use("/api", playsRouter);
app.use("/api", userLikesRouter);
app.use("/api/users/:id", followsRouter);
app.use("/api/users", usersRouter);
app.use("/api/playlists", playlistsRouter);
app.use("/api/auth", authRouter);
app.use("/api/me", meRouter);

app.get("/api/health", async (req, res) => {
  await pool.query("SELECT 1");
  res.status(200).json({ status: "ok" });
});

app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
