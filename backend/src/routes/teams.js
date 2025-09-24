import { Router } from "express";
import { body, validationResult } from "express-validator";
import { authenticate } from "../middleware/auth.js";
import { createTeam, getTeams, deleteTeam, joinTeam } from "../controllers/teamsController.js";

const router = Router();

router.get("/", getTeams);

router.post(
	"/",
	authenticate,
	[
		body("teamName").notEmpty(),
		body("competitionId").isInt(),
	],
	(req, res, next) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		next();
	},
	createTeam
);

router.post(
	"/:id/join",
	authenticate,
	[body("studentId").isInt()],
	(req, res, next) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		next();
	},
	joinTeam
);

router.delete("/:id", authenticate, deleteTeam);

export default router;


