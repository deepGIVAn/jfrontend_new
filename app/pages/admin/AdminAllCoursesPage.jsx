import { useRouteLoaderData } from "@remix-run/react";

export default function AdminAllCoursesPage() {
	const { user } = useRouteLoaderData("routes/admin");
	
  return (
    <div>
      
    </div>
  )
}
