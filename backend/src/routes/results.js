import { Router } from "express";
import { body, validationResult } from "express-validator";
import { authenticate, requireRole } from "../middleware/auth.js";
import { createOrUpdateResult, getResults, deleteResult } from "../controllers/resultsController.js";

const router = Router();

router.get("/", getResults);

router.post(
	"/",
	authenticate,
	requireRole("admin"),
	[
		body("competitionId").isInt(),
		body("winnerTeamId").isInt(),
		body("runnerUpTeamId").isInt(),
		body("rankings").optional().isArray(),
	],
	(req, res, next) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		next();
	},
	createOrUpdateResult
);

router.put(
	"/:id",
	authenticate,
	requireRole("admin"),
	(req, res, next) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		next();
	},
	createOrUpdateResult
);

router.delete("/:id", authenticate, requireRole("admin"), deleteResult);

export default router;


