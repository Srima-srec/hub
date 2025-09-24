import { useState } from "react";
import api from "../lib/api.js";
import { setAuth } from "../lib/auth.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
	const navigate = useNavigate();
	const [form, setForm] = useState({ email: "", password: "" });
	const [error, setError] = useState("");

	const submit = async (e) => {
		e.preventDefault();
		setError("");
		try {
			const res = await api.post("/auth/login", form);
			setAuth(res.data);
			navigate("/");
		} catch (e) {
			setError("Invalid credentials");
		}
	};

	return (
		<div className="max-w-sm mx-auto bg-white border rounded p-4 space-y-3">
			<h2 className="text-xl font-semibold">Login</h2>
			<form onSubmit={submit} className="space-y-2">
				<input className="input" type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
				<input className="input" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
				<button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Login</button>
				{error && <div className="text-sm text-red-600">{error}</div>}
			</form>
		</div>
	);
}
