// import AdminDashboard from "../components/dashboard/AdminDashboard";
import AdminDashboard from "../components/dashboard/admin/AdminDashboard";
import UserDashboard from "../components/dashboard/UserDashboard";
import WebLayout from "../layouts/WebLayout";

export default function Dashboard({user, profile, setProfile}) {
  return (
    <>
      {user?.role == "admin" ? (
        <WebLayout footer={false} user={user} animate={false} bot={false} header={false}>
          <div className="bg-white h-screen w-screen">
            <AdminDashboard user={user} />
          </div>
        </WebLayout>
      ) : (
        <WebLayout footer={false} user={user} profile={profile} setProfile={setProfile} animate={false} bot={false}>
         <div className="bg-dark-100 text-white">
            <UserDashboard user={user} profile={profile} setProfile={setProfile} />
         </div>
        </WebLayout>
      )}
    </>
  );
}
