import { Result, Competition, Team } from "../models/index.js";

export const createOrUpdateResult = async (req, res) => {
	const { competitionId } = req.body;
	try {
		let result = await Result.findOne({ where: { competitionId } });
		if (result) {
			await result.update(req.body);
			return res.json(result);
		}
		result = await Result.create(req.body);
		res.status(201).json(result);
	} catch (e) {
		res.status(400).json({ message: "Failed to save result" });
	}
};

export const getResults = async (_req, res) => {
	const list = await Result.findAll({
		include: [
			{ model: Competition },
			{ model: Team, as: "WinnerTeam" },
			{ model: Team, as: "RunnerUpTeam" },
		],
	});
	res.json(list);
};

export const deleteResult = async (req, res) => {
	const { id } = req.params;
	const result = await Result.findByPk(id);
	if (!result) return res.status(404).json({ message: "Not found" });
	await result.destroy();
	res.json({ success: true });
};


