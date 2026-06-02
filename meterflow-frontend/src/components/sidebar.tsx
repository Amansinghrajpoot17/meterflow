import { useUser } from "../contexts/UserContext";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const { role } = useUser();

  return (
    <div className="w-64 bg-white shadow-xl h-screen fixed left-0 top-0 p-6 border-r border-gray-200 z-40">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">MeterFlow</h2>
      <ul className="space-y-4">
        <li>
          <Link to="/dashboard" className="text-lg font-medium text-gray-700 block cursor-pointer hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/api-keys" className="text-lg font-medium text-gray-700 block cursor-pointer hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50">
            API Keys
          </Link>
        </li>
        {role === 'user' && (
          <li>
            <Link to="/usage" className="text-lg font-medium text-gray-700 block cursor-pointer hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50">
              Usage
            </Link>
          </li>
        )}
        {role === 'admin' && (
          <>
            <li>
              <Link to="/users" className="text-lg font-medium text-gray-700 block cursor-pointer hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50">
                Users
              </Link>
            </li>
            <li>
              <Link to="/settings" className="text-lg font-medium text-gray-700 block cursor-pointer hover:text-purple-600 p-2 rounded-lg hover:bg-purple-50">
                Settings
              </Link>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}

