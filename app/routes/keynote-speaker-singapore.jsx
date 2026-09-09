import { redirect } from "@remix-run/node";

export async function loader() {
	return redirect("/keynotes", 301);
}

export default function KeynoteSpeakerSingapore() {
	return null;
}
