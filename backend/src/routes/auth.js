import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import { User, Student } from "../models/index.js";
import { config } from "../config.js";

const router = Router();

router.post(
	"/register",
	[
		body("email").isEmail(),
		body("password").isLength({ min: 6 }),
		body("role").optional().isIn(["admin", "student"]),
	],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const { email, password, role = "student", student } = req.body;
		try {
			const existing = await User.findOne({ where: { email } });
			if (existing) return res.status(409).json({ message: "Email already in use" });
			const passwordHash = await bcrypt.hash(password, 10);
			const user = await User.create({ email, passwordHash, role });
			if (role === "student" && student) {
				await Student.create({ ...student, userId: user.id });
			}
			return res.status(201).json({ id: user.id, email: user.email, role: user.role });
		} catch (e) {
			return res.status(500).json({ message: "Registration failed" });
		}
	}
);

router.post(
	"/login",
	[body("email").isEmail(), body("password").isString()],
	async (req, res) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
		const { email, password } = req.body;
		try {
			const user = await User.findOne({ where: { email } });
			if (!user) return res.status(401).json({ message: "Invalid credentials" });
			const ok = await bcrypt.compare(password, user.passwordHash);
			if (!ok) return res.status(401).json({ message: "Invalid credentials" });
			const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, config.jwtSecret, {
				expiresIn: "7d",
			});
			return res.json({ token, user: { id: user.id, role: user.role, email: user.email } });
		} catch (e) {
			return res.status(500).json({ message: "Login failed" });
		}
	}
);

export default router;


