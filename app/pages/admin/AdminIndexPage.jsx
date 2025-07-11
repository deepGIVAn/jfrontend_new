import { useRouteLoaderData } from "@remix-run/react";

export default function AdminIndexPage() {
  const { user } = useRouteLoaderData("routes/admin");

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {user?.name || 'Admin'} 
        </h1>
        <span className="text-4xl">👋</span>
      </div>
      
    </div>
  )
}
