import { LayoutDashboard, Users, UserPlus } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user } = useAuth();

  const adminNavItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Employees", path: "/employees", icon: Users },
    { label: "Add Employee", path: "/employees/add", icon: UserPlus },
  ];

  const userNavItems = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Employees", path: "/employees", icon: Users },
  ];

  const navItems = user?.role === "ADMIN" ? adminNavItems : userNavItems;

  return (
    <aside className="hidden w-72 border-r border-slate-200 bg-white p-6 lg:block">
      <div className="mb-8">
        <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <h1 className="text-xl font-bold text-slate-900">
          {user?.role === "ADMIN" ? "Admin Panel" : "User Panel"}
        </h1>

        <p className="text-sm text-slate-500">
          Logged in as {user?.name} ({user?.role})
        </p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}