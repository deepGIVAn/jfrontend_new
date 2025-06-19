import AdminDashboard from "../components/dashboard/AdminDashboard";
import UserDashboard from "../components/dashboard/UserDashboard";
import WebLayout from "../layouts/WebLayout";

export default function Dashboard({user, profile, setProfile}) {
  return (
    <WebLayout footer={false} user={user} profile={profile} setProfile={setProfile} animate={false} bot={false}>
      <div className="bg-dark-100 text-white">
        {user?.role == "admin" ?
          <AdminDashboard user={user} />
          :
          <UserDashboard user={user} profile={profile} setProfile={setProfile} />
        }
      </div>
    </WebLayout>
  );
}
