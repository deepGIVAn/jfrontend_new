import { redirect } from "@remix-run/node";

export async function loader() {
	return redirect("/ai-training", 301);
}

export default function AiTrainingForCorporatesSingaporeRedirect() {
	return null;
}
