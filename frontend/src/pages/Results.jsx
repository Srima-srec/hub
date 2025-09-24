import { useEffect, useState } from "react";
import api from "../lib/api.js";
import { getAuth } from "../lib/auth.js";

export default function Results() {
    const [list, setList] = useState([]);
    const [teams, setTeams] = useState([]);
    const [comps, setComps] = useState([]);
	const [form, setForm] = useState({ competitionId: "", winnerTeamId: "", runnerUpTeamId: "", rankings: "" });
	const [message, setMessage] = useState("");
	const [error, setError] = useState("");
	const auth = typeof window !== 'undefined' ? getAuth() : null;

	const load = async () => {
		const [r, t, c] = await Promise.all([
			api.get("/results"), api.get("/teams"), api.get("/competitions")
		]);
		setList(r.data);
		setTeams(t.data);
		setComps(c.data);
	};
	useEffect(() => { load(); }, []);

	const submit = async (e) => {
		e.preventDefault();
		setMessage(""); setError("");
		try {
			if (!form.competitionId || !form.winnerTeamId || !form.runnerUpTeamId) {
				throw new Error("Competition, Winner and Runner-up are required");
			}
			const payload = {
				competitionId: Number(form.competitionId),
				winnerTeamId: Number(form.winnerTeamId),
				runnerUpTeamId: Number(form.runnerUpTeamId),
				rankings: form.rankings ? form.rankings.split(',').map(s=>s.trim()) : [],
			};
			await api.post("/results", payload);
			setForm({ competitionId: "", winnerTeamId: "", runnerUpTeamId: "", rankings: "" });
			await load();
			setMessage("Result saved");
		} catch (err) {
			setError(err?.response?.data?.message || err?.message || "Failed to save");
		}
	};

	return (
		<div className="space-y-6">
			<h2 className="text-xl font-semibold">Results</h2>

			{auth?.user?.role === 'admin' && (
				<form onSubmit={submit} className="bg-white p-4 border rounded grid gap-2 md:grid-cols-2">
					<select className="input" value={form.competitionId} onChange={e=>setForm({...form, competitionId:e.target.value})} required>
						<option value="">Competition</option>
						{comps.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
					</select>
					<select className="input" value={form.winnerTeamId} onChange={e=>setForm({...form, winnerTeamId:e.target.value})} required>
						<option value="">Winner Team</option>
						{teams.filter(t => String(t.competitionId) === String(form.competitionId)).map(t => <option key={t.id} value={t.id}>{t.teamName}</option>)}
					</select>
					<select className="input" value={form.runnerUpTeamId} onChange={e=>setForm({...form, runnerUpTeamId:e.target.value})} required>
						<option value="">Runner-up Team</option>
						{teams.filter(t => String(t.competitionId) === String(form.competitionId)).map(t => <option key={t.id} value={t.id}>{t.teamName}</option>)}
					</select>
					<input className="input" placeholder="Rankings (comma separated)" value={form.rankings} onChange={e=>setForm({...form, rankings:e.target.value})} />
					<button className="md:col-span-2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Save Result</button>
					{message && <div className="md:col-span-2 text-green-700 text-sm">{message}</div>}
					{error && <div className="md:col-span-2 text-red-600 text-sm">{error}</div>}
				</form>
			)}

            <div className="grid gap-4">
                {list.map(r => {
                    const comp = comps.find(c => c.id === r.competitionId);
                    const winner = teams.find(t => t.id === r.winnerTeamId);
                    const runner = teams.find(t => t.id === r.runnerUpTeamId);
                    return (
                        <div key={r.id} className="p-4 bg-white border rounded">
                            <div className="font-semibold text-lg">{comp?.name || r.Competition?.name || `Competition #${r.competitionId}`}</div>
                            {comp && (
                                <div className="text-sm text-gray-600">Date: {new Date(comp.date).toLocaleDateString()} · Venue: {comp.venue} · Organizer: {comp.organizer}</div>
                            )}
                            <div className="mt-2">
                                <div className="text-sm"><span className="font-medium">Winner:</span> {winner?.teamName || r.WinnerTeam?.teamName || r.winnerTeamId}</div>
                                <div className="text-sm"><span className="font-medium">Runner-up:</span> {runner?.teamName || r.RunnerUpTeam?.teamName || r.runnerUpTeamId}</div>
                            </div>
                            <div className="text-sm mt-2"><span className="font-medium">Rankings:</span> {(r.rankings||[]).join(', ') || '—'}</div>
                        </div>
                    );
                })}
            </div>
		</div>
	);
}
