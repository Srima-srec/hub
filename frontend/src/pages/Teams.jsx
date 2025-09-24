import { useEffect, useState } from "react";
import api from "../lib/api.js";

export default function Teams() {
	const [list, setList] = useState([]);
	const [form, setForm] = useState({ teamName: "", competitionId: "" });
	const [joinForm, setJoinForm] = useState({ teamId: "", studentId: "" });
	const [comps, setComps] = useState([]);

	const load = async () => {
		const [teamsRes, compsRes] = await Promise.all([
			api.get("/teams"),
			api.get("/competitions"),
		]);
		setList(teamsRes.data);
		setComps(compsRes.data);
	};
	useEffect(() => { load(); }, []);

	const create = async (e) => {
		e.preventDefault();
		await api.post("/teams", { ...form, competitionId: Number(form.competitionId) });
		setForm({ teamName: "", competitionId: "" });
		await load();
	};

	const join = async (e) => {
		e.preventDefault();
		await api.post(`/teams/${joinForm.teamId}/join`, { studentId: Number(joinForm.studentId) });
		setJoinForm({ teamId: "", studentId: "" });
		await load();
	};

	return (
		<div className="space-y-6">
			<h2 className="text-xl font-semibold">Teams</h2>

			<div className="grid md:grid-cols-2 gap-4">
				<form onSubmit={create} className="bg-white p-4 border rounded space-y-2">
					<div className="font-medium">Create Team</div>
					<input className="input" placeholder="Team Name" value={form.teamName} onChange={e=>setForm({...form, teamName:e.target.value})} required />
					<select className="input" value={form.competitionId} onChange={e=>setForm({...form, competitionId:e.target.value})} required>
						<option value="">Select Competition</option>
						{comps.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
					</select>
					<button className="bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 w-full">Create</button>
				</form>

				<form onSubmit={join} className="bg-white p-4 border rounded space-y-2">
					<div className="font-medium">Join Team</div>
					<select className="input" value={joinForm.teamId} onChange={e=>setJoinForm({...joinForm, teamId:e.target.value})} required>
						<option value="">Select Team</option>
						{list.map(t => <option key={t.id} value={t.id}>{t.teamName}</option>)}
					</select>
					<input className="input" placeholder="Student ID" value={joinForm.studentId} onChange={e=>setJoinForm({...joinForm, studentId:e.target.value})} required />
					<button className="bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 w-full">Join</button>
				</form>
			</div>

			<div className="grid gap-4">
				{list.map(t => (
					<div key={t.id} className="p-4 bg-white border rounded">
						<div className="font-semibold">{t.teamName}</div>
						<div className="text-sm text-gray-600">Competition: {t.Competition?.name || t.competitionId}</div>
						<div className="text-sm">Members: {(t.memberIds||[]).join(', ') || '—'}</div>
					</div>
				))}
			</div>
		</div>
	);
}
