import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { config } from "./config.js";
import { syncDatabase } from "./models/index.js";

import authRoutes from "./routes/auth.js";
import studentRoutes from "./routes/students.js";
import competitionRoutes from "./routes/competitions.js";
import teamRoutes from "./routes/teams.js";
import resultRoutes from "./routes/results.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/competitions", competitionRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/results", resultRoutes);

const start = async () => {
	await syncDatabase();
	app.listen(config.port, () => {
		console.log(`Backend running on http://localhost:${config.port}`);
	});
};

start();


