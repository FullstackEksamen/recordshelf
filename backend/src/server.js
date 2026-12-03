import "dotenv/config";
import express from "express";
import cors from "cors";
import errorHandler from "./middleware/error.middleware.js";
import pool from "./db.js";

const app = express();
app.use(express.json());
app.use(cors());

// Routes her når de er bygget
// app.use("/api/tracks", tracksRouter);

app.use(errorHandler);

// test database forbindelse og log tidspunkt i console
const result = await pool.query("SELECT NOW()");
console.log(result.rows[0]);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
