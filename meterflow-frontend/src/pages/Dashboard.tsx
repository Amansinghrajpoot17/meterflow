import { useUser } from "../contexts/UserContext";
import { useEffect } from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/navbar";
import AdminDashboard from "../components/AdminDashboard";
import UserDashboard from "../components/UserDashboard";

export default function Dashboard() {
  const { role, loading, user } = useUser();

  useEffect(() => {
    // Mock user data if not set (for demo)
    if (!user && !loading) {
      const mockUser = {
        email: "demo@example.com",
        apiKey: "mf_mock_key",
        plan: "Free",
        role: (localStorage.getItem("role") as 'admin' | 'user') || 'user'
      };
      // Normally fetch from API
      // setUser(mockUser);
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-64">
        <Navbar />
        <div className="p-8">
          {role === 'admin' ? <AdminDashboard /> : <UserDashboard />}
        </div>
      </div>
    </div>
  );
}

