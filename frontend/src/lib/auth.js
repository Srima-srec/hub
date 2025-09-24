export function getAuth() {
	try {
		const raw = localStorage.getItem("auth");
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}

export function setAuth({ token, user }) {
	localStorage.setItem("token", token);
	localStorage.setItem("auth", JSON.stringify({ token, user }));
}

export function clearAuth() {
	localStorage.removeItem("token");
	localStorage.removeItem("auth");
}


