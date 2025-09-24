import { useState } from "react";
import api from "../lib/api.js";
import { setAuth } from "../lib/auth.js";
import { useNavigate } from "react-router-dom";

export default function Signup() {
	const navigate = useNavigate();
	const [form, setForm] = useState({ email: "", password: "", name: "", rollNumber: "", department: "", year: 1 });
	const [error, setError] = useState("");

	const submit = async (e) => {
		e.preventDefault();
		setError("");
		try {
			await api.post("/auth/register", {
				email: form.email,
				password: form.password,
				role: "student",
				student: {
					name: form.name,
					rollNumber: form.rollNumber,
					department: form.department,
					email: form.email,
					year: Number(form.year),
				},
			});
			navigate("/login");
		} catch (e) {
			setError("Signup failed");
		}
	};

	return (
		<div className="max-w-lg mx-auto bg-white border rounded p-4 space-y-3">
			<h2 className="text-xl font-semibold">Student Signup</h2>
			<form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-2">
				<input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
				<input className="input" placeholder="Roll Number" value={form.rollNumber} onChange={e=>setForm({...form, rollNumber:e.target.value})} required />
				<input className="input md:col-span-2" placeholder="Department" value={form.department} onChange={e=>setForm({...form, department:e.target.value})} required />
				<input className="input" type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
				<input className="input" type="number" min="1" placeholder="Year" value={form.year} onChange={e=>setForm({...form, year:e.target.value})} required />
				<input className="input md:col-span-2" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
				<button className="md:col-span-2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Signup</button>
				{error && <div className="md:col-span-2 text-sm text-red-600">{error}</div>}
			</form>
		</div>
	);
}
