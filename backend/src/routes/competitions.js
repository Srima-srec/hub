import { Router } from "express";
import { body, validationResult } from "express-validator";
import { authenticate, requireRole } from "../middleware/auth.js";
import { createCompetition, getCompetitions, updateCompetition, deleteCompetition } from "../controllers/competitionsController.js";

const router = Router();

router.get("/", getCompetitions);

router.post(
	"/",
	authenticate,
	requireRole("admin"),
	[
		body("name").notEmpty(),
		body("description").notEmpty(),
		body("date").isISO8601(),
		body("venue").notEmpty(),
		body("organizer").notEmpty(),
	],
	(req, res, next) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		next();
	},
	createCompetition
);

router.put("/:id", authenticate, requireRole("admin"), updateCompetition);
router.delete("/:id", authenticate, requireRole("admin"), deleteCompetition);

export default router;


