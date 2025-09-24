import { useEffect, useState } from "react";
import api from "../lib/api.js";
import { getAuth } from "../lib/auth.js";

export default function Competitions() {
    const [list, setList] = useState([]);
    const [teams, setTeams] = useState([]);
	const [form, setForm] = useState({ name: "", description: "", date: "", venue: "", organizer: "" });
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState("");
	const [error, setError] = useState("");
	const auth = typeof window !== 'undefined' ? getAuth() : null;

    const load = async () => {
        const [compsRes, teamsRes] = await Promise.all([
            api.get("/competitions"),
            api.get("/teams"),
        ]);
        setList(compsRes.data);
        setTeams(teamsRes.data);
    };
	useEffect(() => { load(); }, []);

	const submit = async (e) => {
		e.preventDefault();
		setMessage("");
		setError("");
		setLoading(true);
		try {
			if (!form.name || !form.description || !form.venue || !form.organizer || !form.date) {
				throw new Error("All fields are required");
			}
			await api.post("/competitions", { ...form, date: new Date(form.date).toISOString() });
			setForm({ name: "", description: "", date: "", venue: "", organizer: "" });
			await load();
			setMessage("Competition created successfully");
		} catch (err) {
			setError(err?.response?.data?.message || err?.message || "Failed to save");
		} finally { 
			setLoading(false); 
		}
	};

	return (
		<div className="space-y-6">
			<h2 className="text-xl font-semibold">Competitions</h2>

			{auth?.user?.role === 'admin' && (
				<form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4 rounded border">
					<input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
					<input className="input" placeholder="Venue" value={form.venue} onChange={e=>setForm({...form, venue:e.target.value})} required />
					<input className="input" type="date" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} required />
					<input className="input md:col-span-2" placeholder="Organizer" value={form.organizer} onChange={e=>setForm({...form, organizer:e.target.value})} required />
					<textarea className="input md:col-span-3" placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} required />
					<button disabled={loading} className="md:col-span-3 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">{loading? 'Saving...' : 'Add Competition'}</button>
					{message && <div className="md:col-span-3 text-green-700 text-sm">{message}</div>}
					{error && <div className="md:col-span-3 text-red-600 text-sm">{error}</div>}
				</form>
			)}

            <div className="grid gap-4">
                {list.map(c => {
                    const compTeams = teams.filter(t => t.competitionId === c.id);
                    return (
                        <div key={c.id} className="p-4 bg-white border rounded">
                            <div className="font-semibold text-lg">{c.name}</div>
                            <div className="text-sm text-gray-600">Date: {new Date(c.date).toLocaleDateString()} · Venue: {c.venue} · Organizer: {c.organizer}</div>
                            <p className="mt-2 text-gray-700">{c.description}</p>
                            <div className="mt-3">
                                <div className="text-sm font-medium text-gray-700">Teams ({compTeams.length}):</div>
                                {compTeams.length ? (
                                    <ul className="list-disc pl-5 text-sm text-gray-700">
                                        {compTeams.map(t => (
                                            <li key={t.id}>{t.teamName} {Array.isArray(t.memberIds) && t.memberIds.length ? `(${t.memberIds.length} members)` : ""}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="text-sm text-gray-500">No teams yet.</div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
		</div>
	);
}
