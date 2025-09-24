import { Router } from "express";
import { body, validationResult } from "express-validator";
import { authenticate } from "../middleware/auth.js";
import { createStudent, getStudents, updateStudent, deleteStudent } from "../controllers/studentsController.js";

const router = Router();

router.get("/", getStudents);

router.post(
	"/",
	[
		body("name").notEmpty(),
		body("rollNumber").notEmpty(),
		body("department").notEmpty(),
		body("email").isEmail(),
		body("year").isInt({ min: 1 }),
	],
	(req, res, next) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		next();
	},
	createStudent
);

router.put(
	"/:id",
	authenticate,
	(req, _res, next) => {
		// Students can update their own student profile; we trust frontend to pass right id or enforce via additional checks
		next();
	},
	updateStudent
);

router.delete("/:id", authenticate, deleteStudent);

export default router;


