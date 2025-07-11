import { useRouteLoaderData } from "@remix-run/react";

export default function AdminVideoLibraryPage() {
	const { user } = useRouteLoaderData("routes/admin");

  return (
    <div>
      
    </div>
  )
}
