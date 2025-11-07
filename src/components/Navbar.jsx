
import { useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { Menu } from "lucide-react";

export default function Navbar({ toggleSidebar }) {
  const { logout } = useContext(AuthContext);

  return (
    <div className="flex justify-between items-center bg-white/40 backdrop-blur-xl border-b border-white/30 p-4 md:px-8 shadow-md sticky top-0 z-40">
      {/* Left section */}
      <div className="flex items-center gap-3">
        <button
          className="md:hidden p-2 rounded-xl bg-teal-600/20 hover:bg-teal-600/40 transition-transform duration-200 hover:scale-105"
          onClick={toggleSidebar}
        >
          <Menu className="text-teal-700 w-6 h-6" />
        </button>
        <h1 className="text-2xl font-bold text-teal-700 tracking-wide drop-shadow-sm">
          Admin Panel
        </h1>
      </div>

      {/* Right section */}
      <button
        onClick={logout}
        className="px-5 py-2 bg-gradient-to-r from-teal-600 to-teal-500 text-white font-medium rounded-xl shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
      >
        Logout
      </button>
    </div>
  );
}
