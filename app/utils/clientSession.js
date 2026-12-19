// Browser-side session. The site is a static export, so there is no server to hold a
// session cookie: the signed-in user (as returned by the API) lives in localStorage.
// The API is what actually protects data; these helpers only drive navigation.
const KEY = "jj_session_user";

export function getSessionUser() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}

export function setSessionUser(user) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(KEY, JSON.stringify(user));
	} catch {
		// Storage unavailable (private mode / quota): the user simply stays signed out.
	}
}

export function clearSessionUser() {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.removeItem(KEY);
	} catch {
		// Nothing to clear.
	}
}

// Same shape the old cookie session exposed, so route guards read the same way.
export function getSession() {
	const user = getSessionUser();
	return {
		has: (key) => key === "user" && Boolean(user),
		get: (key) => (key === "user" ? user : undefined),
	};
}
