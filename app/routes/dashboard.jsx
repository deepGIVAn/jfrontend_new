import { redirect } from "@remix-run/node";
import Dashboard from "../pages/Dashboard";
import { getSession } from "../sessions.server";
import { Routespath } from "../lib/routes";
import { useLoaderData, useNavigate } from "@remix-run/react";
import { useState, useEffect, useRef } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { clearReturnPath } from "../store/slices/helperSlice";
import { clearReturnPath, getReturnPath } from "../utils/localStorage";

export async function loader({ request }) {
    const session = await getSession(request.headers.get("Cookie"));

    if (!session.has("user")) {
      return redirect(Routespath.signin);
    }

    let user = session.get("user");
    if (user && user.role == "admin") {
      return redirect(Routespath.admin);
    } else if (user && user.role == "seo") {
      return redirect(Routespath.adminFaqs);
    }

    return Response.json({ user: user });
}

export default function DashboardPage() {
  const { user } = useLoaderData();
  const navigate = useNavigate();
  // const dispatch = useDispatch();
  const returnPath = getReturnPath();
  // const returnPath = useSelector(state => state.helper.returnPath);
  const [profile, setProfile] = useState(false);
  const hasNavigated = useRef(false);

  useEffect(() => {
    // Check if we have a valid return path and haven't navigated yet
    if (returnPath && 
        returnPath.trim() !== "" && 
        returnPath !== null && 
        returnPath !== "null" && 
        returnPath !== "undefined" && 
        returnPath !== undefined && 
        !hasNavigated.current) {
      
      hasNavigated.current = true;
      // dispatch(clearReturnPath());
      clearReturnPath();
      
      // decode the returnPath if it's encoded
      console.log(decodeURIComponent(returnPath));
      
      // navigate to the returnPath
      navigate(decodeURIComponent(returnPath));
    }
  }, [returnPath, navigate]);

  // Show loading if we're about to navigate
  if (returnPath && 
      returnPath.trim() !== "" && 
      returnPath !== null && 
      returnPath !== "null" && 
      returnPath !== "undefined" && 
      returnPath !== undefined) {
    return <div>Loading..</div>;
  }

  return <Dashboard user={user} profile={profile} setProfile={setProfile} />;
}