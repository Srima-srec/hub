import { Competition } from "../models/index.js";

export const createCompetition = async (req, res) => {
	try {
		const comp = await Competition.create(req.body);
		res.status(201).json(comp);
	} catch (e) {
		res.status(400).json({ message: "Failed to create competition" });
	}
};

export const getCompetitions = async (_req, res) => {
	const list = await Competition.findAll();
	res.json(list);
};

export const updateCompetition = async (req, res) => {
	const { id } = req.params;
	try {
		const comp = await Competition.findByPk(id);
		if (!comp) return res.status(404).json({ message: "Not found" });
		await comp.update(req.body);
		res.json(comp);
	} catch (e) {
		res.status(400).json({ message: "Failed to update" });
	}
};

export const deleteCompetition = async (req, res) => {
	const { id } = req.params;
	const comp = await Competition.findByPk(id);
	if (!comp) return res.status(404).json({ message: "Not found" });
	await comp.destroy();
	res.json({ success: true });
};


