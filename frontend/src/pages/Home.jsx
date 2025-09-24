import { Link } from "react-router-dom";

export default function Home() {
	return (
		<div className="space-y-6">
			<h1 className="text-2xl font-semibold">Welcome to Campus Competition Hub</h1>
			<p className="text-gray-700">Register students, manage competitions and teams, and publish results.</p>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				<Link to="/students" className="p-4 rounded border bg-white hover:shadow">Students</Link>
				<Link to="/competitions" className="p-4 rounded border bg-white hover:shadow">Competitions</Link>
				<Link to="/teams" className="p-4 rounded border bg-white hover:shadow">Teams</Link>
				<Link to="/results" className="p-4 rounded border bg-white hover:shadow">Results</Link>
			</div>
		</div>
	);
}
