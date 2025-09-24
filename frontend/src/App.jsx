import React from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { getAuth, clearAuth } from "./lib/auth.js";

export default function App() {
	const auth = getAuth();
	const navigate = useNavigate();
	const logout = () => { clearAuth(); navigate("/login"); };
	return (
		<div className="min-h-screen flex flex-col">
			<nav className="bg-white border-b border-gray-200">
				<div className="max-w-6xl mx-auto px-4">
					<div className="flex h-14 items-center justify-between">
						<Link to="/" className="font-semibold text-indigo-600">Campus Competition Hub</Link>
						<div className="flex items-center gap-4">
							<NavLink to="/" end className={({isActive}) => `px-2 py-1 rounded ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`}>Home</NavLink>
							<NavLink to="/students" className={({isActive}) => `px-2 py-1 rounded ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`}>Students</NavLink>
							<NavLink to="/competitions" className={({isActive}) => `px-2 py-1 rounded ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`}>Competitions</NavLink>
							<NavLink to="/teams" className={({isActive}) => `px-2 py-1 rounded ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`}>Teams</NavLink>
							<NavLink to="/results" className={({isActive}) => `px-2 py-1 rounded ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`}>Results</NavLink>
							{!auth ? (
								<NavLink to="/login" className={({isActive}) => `px-2 py-1 rounded ${isActive ? 'text-white bg-indigo-600' : 'text-gray-700 hover:text-indigo-600'}`}>Login</NavLink>
							) : (
								<button onClick={logout} className="px-2 py-1 rounded text-gray-700 hover:text-indigo-600">Logout</button>
							)}
						</div>
					</div>
				</div>
			</nav>
			<main className="flex-1 max-w-6xl mx-auto w-full p-4">
				<Outlet />
			</main>
			<footer className="py-6 text-center text-sm text-gray-500">© {new Date().getFullYear()} Campus Competition Hub</footer>
		</div>
	);
}
