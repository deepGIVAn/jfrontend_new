import { redirect } from "react-router";

export async function loader() {
	return redirect("/keynotes", 301);
}

export default function KeynoteSpeakerSingapore() {
	return null;
}
