import { Student } from "../models/index.js";

export const createStudent = async (req, res) => {
	try {
		const student = await Student.create(req.body);
		res.status(201).json(student);
	} catch (e) {
		res.status(400).json({ message: "Failed to create student" });
	}
};

export const getStudents = async (_req, res) => {
	const list = await Student.findAll();
	res.json(list);
};

export const updateStudent = async (req, res) => {
	const { id } = req.params;
	try {
		const student = await Student.findByPk(id);
		if (!student) return res.status(404).json({ message: "Not found" });
		await student.update(req.body);
		res.json(student);
	} catch (e) {
		res.status(400).json({ message: "Failed to update" });
	}
};

export const deleteStudent = async (req, res) => {
	const { id } = req.params;
	const student = await Student.findByPk(id);
	if (!student) return res.status(404).json({ message: "Not found" });
	await student.destroy();
	res.json({ success: true });
};


