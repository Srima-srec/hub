import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import Students from "./pages/Students.jsx";
import Competitions from "./pages/Competitions.jsx";
import Teams from "./pages/Teams.jsx";
import Results from "./pages/Results.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import "./index.css";

const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{ index: true, element: <Home /> },
			{ path: "students", element: <Students /> },
			{ path: "competitions", element: <Competitions /> },
			{ path: "teams", element: <Teams /> },
			{ path: "results", element: <Results /> },
			{ path: "login", element: <Login /> },
			{ path: "signup", element: <Signup /> },
		],
	},
]);

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>
);
