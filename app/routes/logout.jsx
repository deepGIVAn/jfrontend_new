import { redirect } from "react-router";
import { clearSessionUser } from "../utils/clientSession";
import { Routespath } from "../lib/routes";

export async function clientAction() {
  clearSessionUser();
  return redirect(Routespath.signin);
}

export async function clientLoader() {
  return redirect(Routespath.signin);
}

export default function Logout() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Logging out...</h1>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
      </div>
    </div>
  )
}
