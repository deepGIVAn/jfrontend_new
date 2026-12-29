import { useEffect } from "react";
import { useNavigate } from "react-router";
import { getSessionUser } from "../utils/clientSession";
import { Routespath } from "../lib/routes";

// Sign-in, sign-up and forgot-password are pre-rendered pages. On a direct visit the
// route's clientLoader does not run, so this sends an already signed-in user to the dashboard.
export function useRedirectIfSignedIn() {
	const navigate = useNavigate();
	useEffect(() => {
		if (getSessionUser()) navigate(Routespath.dashboard, { replace: true });
	}, [navigate]);
}
