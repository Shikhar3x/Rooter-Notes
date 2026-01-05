//const express = require("express")
import express from "express";
import cors from "cors";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

//console.log(process.env.MONGODB_URI)

const app = express();
const PORT = process.env.PORT || 3000;

//middleware

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(rateLimiter);

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
  app.listen(3000, () => {
    console.log("Server is running on port => " + PORT);
  });
});
