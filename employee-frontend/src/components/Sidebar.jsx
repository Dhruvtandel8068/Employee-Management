import { LayoutDashboard, Users, UserPlus, UserCircle2, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-white text-slate-900 shadow-md"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`;

  return (
    <aside className="hidden w-80 bg-slate-950 text-white lg:block">
      <div className="flex h-full flex-col px-6 py-7">
        <div className="mb-8">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-2xl font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || "E"}
          </div>
          <h2 className="text-3xl font-bold">Dhruv Employee Hub</h2>
          <p className="mt-1 text-sm text-slate-400">
            {user?.role === "ADMIN" ? "Admin workspace" : "Employee workspace"}
          </p>
        </div>

        <nav className="space-y-3">
          <NavLink to="/dashboard" className={navItemClass}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/employees" className={navItemClass}>
            <Users size={18} />
            Employees
          </NavLink>

          <NavLink to="/employees/add" className={navItemClass}>
            <UserPlus size={18} />
            Add Employee
          </NavLink>

          <NavLink to="/profile" className={navItemClass}>
            <UserCircle2 size={18} />
            My Profile
          </NavLink>
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 rounded-2xl bg-red-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}