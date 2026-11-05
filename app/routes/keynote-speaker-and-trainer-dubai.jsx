import { redirect } from "@remix-run/node";

export async function loader() {
	return redirect("/keynote-speaker-dubai", 301);
}

export default function KeynoteSpeakerAndTrainerDubaiRedirect() {
	return null;
}
