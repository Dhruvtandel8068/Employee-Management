import { LayoutDashboard, Users, UserPlus } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Employees", path: "/employees", icon: Users },
  { label: "Add Employee", path: "/employees/add", icon: UserPlus },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 border-r border-slate-200 bg-white p-6 lg:block">
      <div className="mb-8">
        <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-600 text-white text-lg font-bold">
          D
        </div>
        <h1 className="text-xl font-bold text-slate-900">Dhruv EMS</h1>
        <p className="text-sm text-slate-500">Employee Management System</p>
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
                    ? "bg-brand-50 text-brand-700"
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