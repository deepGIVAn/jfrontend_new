// import AdminDashboard from "../components/dashboard/AdminDashboard";
import { useDispatch, useSelector } from "react-redux";
import AdminDashboard from "../components/dashboard/admin/AdminDashboard";
import UserDashboard from "../components/dashboard/UserDashboard";
import WebLayout from "../layouts/WebLayout";
import { useState, useEffect } from "react";
import { setFirstLogin } from "../store/slices/helperSlice";

export default function Dashboard({user, profile, setProfile}) {
  const firstLogin = useSelector(state => state.helper.firstLogin);
  const [isLoading, setIsLoading] = useState(!firstLogin);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!firstLogin) {
      dispatch(setFirstLogin(true));
    }
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 4000); // 3 seconds loading

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#0D0D12] flex items-center justify-center z-50">
        <div className="text-center">
          {/* Elegant loading text with glow effect */}
          <h1 className="text-xl !font-semibold md:text-4xl text-white mb-10  glow-text">
            Dashboard Loading...
          </h1>
          
          {/* Minimal animated underline */}
          <div className="relative w-96 h-1 bg-gray-800/20 rounded-full mx-auto overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#faf8f8] via-[#ffffff] to-[#faf8f8] rounded-full animate-loading-bar"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent rounded-full animate-shimmer"></div>
          </div>
          
          {/* Subtle pulsing indicator */}
          <div className="flex justify-center mt-8 text-white text-xl font-light glow-text">
            Loading your workspace...
            {/* <div className="w-3 h-3 bg-blue-400/60 rounded-full animate-gentle-pulse"></div> */}
          </div>
        </div>

        {/* Minimal CSS Animations */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes loading-bar {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(0%); }
            100% { transform: translateX(100%); }
          }
          
          @keyframes shimmer {
            0% { transform: translateX(-200%); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateX(200%); opacity: 0; }
          }
          
          @keyframes gentle-pulse {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.2); }
          }
          
          .glow-text {
            text-shadow: 
              0 0 20px rgba(147, 197, 253, 0.4),
              0 0 40px rgba(147, 197, 253, 0.3),
              0 0 60px rgba(168, 85, 247, 0.2);
            font-family: 'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif;
            font-weight: 300;
          }
          
          .animate-loading-bar {
            animation: loading-bar 3s ease-in-out infinite;
          }
          
          .animate-shimmer {
            animation: shimmer 4s ease-in-out infinite;
          }
          
          .animate-gentle-pulse {
            animation: gentle-pulse 2.5s ease-in-out infinite;
          }
        `}} />
      </div>
    );
  }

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
