import { useEffect, useState } from "react";
import api from "../lib/api.js";

export default function Students() {
	const [form, setForm] = useState({ name: "", rollNumber: "", department: "", email: "", year: 1 });
	const [list, setList] = useState([]);
	const [loading, setLoading] = useState(false);

	const load = async () => {
		const res = await api.get("/students");
		setList(res.data);
	};

	useEffect(() => { load(); }, []);

	const submit = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			await api.post("/students", form);
			setForm({ name: "", rollNumber: "", department: "", email: "", year: 1 });
			await load();
		} finally { setLoading(false); }
	};

	return (
		<div className="space-y-6">
			<h2 className="text-xl font-semibold">Student Registration</h2>
			<form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4 rounded border">
				<input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
				<input className="input" placeholder="Roll Number" value={form.rollNumber} onChange={e=>setForm({...form, rollNumber:e.target.value})} required />
				<input className="input" placeholder="Department" value={form.department} onChange={e=>setForm({...form, department:e.target.value})} required />
				<input className="input" type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
				<input className="input" type="number" min="1" placeholder="Year" value={form.year} onChange={e=>setForm({...form, year:Number(e.target.value)})} required />
				<button disabled={loading} className="md:col-span-3 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">{loading? 'Saving...' : 'Register'}</button>
			</form>

			<div className="overflow-auto bg-white border rounded">
				<table className="min-w-full">
					<thead className="bg-gray-50">
						<tr>
							<th className="text-left p-2">Name</th>
							<th className="text-left p-2">Roll</th>
							<th className="text-left p-2">Department</th>
							<th className="text-left p-2">Email</th>
							<th className="text-left p-2">Year</th>
						</tr>
					</thead>
					<tbody>
						{list.map(s => (
							<tr key={s.id} className="border-t">
								<td className="p-2">{s.name}</td>
								<td className="p-2">{s.rollNumber}</td>
								<td className="p-2">{s.department}</td>
								<td className="p-2">{s.email}</td>
								<td className="p-2">{s.year}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
