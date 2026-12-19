import { redirect, useLoaderData } from "react-router";
import { Routespath } from "../lib/routes";
import Paymentfailedpage from "../pages/Paymentfailedpage";
import { getSession } from "../utils/clientSession";

export async function clientLoader({ request, params }) {
    const { order_id } = params;
    const session = getSession();

    if (!session.has("user")) {
      return redirect(Routespath.signin);
    }

    return ({ user: session.get("user"), order_id });
}

export default function PaymentFailed() {
  const { user, order_id } = useLoaderData();

  return (
    <>
      <Paymentfailedpage user={user} order_id={order_id} />
    </>
  );
}
