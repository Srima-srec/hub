import jwt from "jsonwebtoken";
import { config } from "../config.js";

export function authenticate(req, res, next) {
	const authHeader = req.headers.authorization || "";
	const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
	if (!token) return res.status(401).json({ message: "Missing token" });
	try {
		const payload = jwt.verify(token, config.jwtSecret);
		req.user = payload; // { id, role, email }
		return next();
	} catch (err) {
		return res.status(401).json({ message: "Invalid token" });
	}
}

export function requireRole(...roles) {
	return (req, res, next) => {
		if (!req.user || !roles.includes(req.user.role)) {
			return res.status(403).json({ message: "Forbidden" });
		}
		next();
	};
}


