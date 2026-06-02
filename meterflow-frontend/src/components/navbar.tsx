import { logout } from "../utlis/auth";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, role, setUser } = useUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleRole = () => {
    // Dev tool for testing role switch
    const newRole: 'admin' | 'user' = role === 'admin' ? 'user' : 'admin';
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
    }
  };

  return (
    <div className="w-full bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 py-2 rounded-lg font-bold">MeterFlow</h1>

      <div className="flex items-center space-x-4">
        {user && (
          <div className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-xl">
            <span className="font-medium text-gray-900">{user.email}</span>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              role === 'admin' 
                ? 'bg-red-100 text-red-800' 
                : 'bg-green-100 text-green-800'
            }`}>
              {role?.toUpperCase()}
            </span>
          </div>
        )}
        <button
          onClick={toggleRole}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium"
          title="Toggle role for testing"
        >
          🔄
        </button>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 font-medium transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

