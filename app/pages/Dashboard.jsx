import AdminDashboard from "../components/dashboard/AdminDashboard";
import UserDashboard from "../components/dashboard/UserDashboard";
import WebLayout from "../layouts/WebLayout";

export default function Dashboard({user}) {
  return (
    <WebLayout footer={false} user={user} animate={false} bot={false}>
      <div className="bg-dark-100 text-white">
        {user?.role == "admin" ?
          <AdminDashboard user={user} />
          :
          <UserDashboard user={user} />
        }
      </div>
    </WebLayout>
  );
}
