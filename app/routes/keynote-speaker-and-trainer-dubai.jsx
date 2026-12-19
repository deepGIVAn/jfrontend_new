import { redirect } from "react-router";

export async function loader() {
	return redirect("/keynote-speaker-dubai", 301);
}

export default function KeynoteSpeakerAndTrainerDubaiRedirect() {
	return null;
}
