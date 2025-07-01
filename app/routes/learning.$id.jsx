import { redirect, useLoaderData } from "@remix-run/react";
import LearningPage from "../pages/LearningPage";
import { getSession } from "../sessions.server";
import { Routespath } from "../lib/routes";
import { API_URL } from "../env";

export async function loader({params, request}) {
  const { id } = params;
  const session = await getSession(request.headers.get("Cookie"));

  if (!session.has("user")) {
    return redirect(`${Routespath.signin}`);
  }
  let user = session.get("user");

  try {
    const res = await fetch(`${API_URL}/products/get-active-product/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": user?.token ? `Bearer ${user.token}` : ''
      },
    });
    const data = await res.json();
    // console.log(data);
    
    if (!data?.success || data?.data?.productType != "course") {
      return redirect(`${Routespath.dashboard}`);
    }
    // if (!data?.productexists) {
    //   return redirect(`${Routespath.dashboard}`);
    // }
    // if (data?.data?.type != "course") {
    //   return redirect(`${Routespath.dashboard}`);
    // }
    return Response.json({active_product:data?.data, user: user})
  } catch (error) {
    return redirect(`${Routespath.dashboard}`);
  }
}

export default function Learning() {
  const { active_product, user } = useLoaderData();

  return (
    <LearningPage active_product={active_product} user={user} />
  )
}
