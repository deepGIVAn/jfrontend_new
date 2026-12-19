import { redirect } from "react-router";

export async function loader() {
	return redirect("/ai-training", 301);
}

export default function AiTrainingForCorporatesSingaporeRedirect() {
	return null;
}
