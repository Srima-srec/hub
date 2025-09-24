import { Team, Competition } from "../models/index.js";

export const createTeam = async (req, res) => {
	try {
		const team = await Team.create(req.body);
		res.status(201).json(team);
	} catch (e) {
		res.status(400).json({ message: "Failed to create team" });
	}
};

export const joinTeam = async (req, res) => {
	const { id } = req.params; // team id
	const { studentId } = req.body;
	try {
		const team = await Team.findByPk(id);
		if (!team) return res.status(404).json({ message: "Not found" });
		const members = Array.isArray(team.memberIds) ? team.memberIds : [];
		if (!members.includes(studentId)) members.push(studentId);
		team.memberIds = members;
		await team.save();
		res.json(team);
	} catch (e) {
		res.status(400).json({ message: "Failed to join team" });
	}
};

export const getTeams = async (_req, res) => {
	const list = await Team.findAll({ include: [{ model: Competition }] });
	res.json(list);
};

export const deleteTeam = async (req, res) => {
	const { id } = req.params;
	const team = await Team.findByPk(id);
	if (!team) return res.status(404).json({ message: "Not found" });
	await team.destroy();
	res.json({ success: true });
};


