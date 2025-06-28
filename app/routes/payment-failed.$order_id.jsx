import { redirect, useLoaderData } from "@remix-run/react";
import { Routespath } from "../lib/routes";
import Paymentfailedpage from "../pages/Paymentfailedpage";
import { getSession } from "../sessions.server";

export async function loader({ request, params }) {
    const { order_id } = params;
    const session = await getSession(request.headers.get("Cookie"));

    if (!session.has("user")) {
      return redirect(Routespath.signin);
    }

    return Response.json({ user: session.get("user"), order_id });
}

export default function PaymentFailed() {
  const { user, order_id } = useLoaderData();

  return (
    <>
      <Paymentfailedpage user={user} order_id={order_id} />
    </>
  );
}
