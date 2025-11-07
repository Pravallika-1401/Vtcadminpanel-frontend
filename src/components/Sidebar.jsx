


import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";

export default function Sidebar({ isOpen, closeSidebar, toggleSidebar }) {
  const links = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/contacts", label: "Contacts" },
    { path: "/hero", label:"Hero"},
    { path: "/products", label: "Products" },
    { path: "/photos", label: "Photos" },
    { path: "/videos", label: "Videos" },
    { path: "/about", label: "About" },
  ];

  return (
    <>
      {/* ✅ Mobile Toggle Button
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 bg-teal-700 text-white p-2 rounded-lg shadow-lg hover:bg-teal-600 transition-all duration-200"
      >
        <FaBars size={20} />
      </button> */}

      {/* ✅ Sidebar */}
      <div
        className={`fixed md:static top-0 left-0 h-full md:h-screen w-64 bg-gradient-to-b from-teal-900/90 to-teal-700/70 backdrop-blur-xl text-white flex flex-col p-6 z-40 shadow-lg transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <h2 className="text-3xl font-extrabold mb-10 text-center tracking-wide drop-shadow-lg">
          VTC Admin
        </h2>

        <nav className="flex flex-col gap-3">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg text-base font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-teal-800 shadow-md"
                    : "hover:bg-white/20 hover:translate-x-1"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
}
