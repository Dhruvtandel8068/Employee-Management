import { Users, UserCheck, Building2, CircleDollarSign } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function StatCard({ title, value, subtitle, icon }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
        </div>
        <div className="rounded-2xl bg-indigo-100 p-3 text-indigo-700">{icon}</div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 p-6">
      <div className="rounded-[32px] bg-gradient-to-r from-slate-950 via-indigo-900 to-violet-900 p-8 text-white shadow-2xl">
        <p className="text-sm text-white/70">Admin Workspace</p>
        <h1 className="mt-2 text-4xl font-bold">Welcome, {user?.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
          Manage employees, departments, payroll and organization data from one dashboard.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Employees" value="128" subtitle="Across all departments" icon={<Users size={22} />} />
        <StatCard title="Active Employees" value="112" subtitle="Currently active" icon={<UserCheck size={22} />} />
        <StatCard title="Departments" value="8" subtitle="Organized teams" icon={<Building2 size={22} />} />
        <StatCard title="Payroll Processed" value="₹ 8.4L" subtitle="This month" icon={<CircleDollarSign size={22} />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Admin Features</h2>
          <div className="mt-4 space-y-3">
            {[
              "Manage employees",
              "Add / Edit / Delete records",
              "View organization statistics",
              "Track departments and reports",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Pending Actions</h2>
          <div className="mt-4 space-y-3">
            {[
              "4 leave requests pending",
              "2 new employees added this week",
              "Payroll review pending",
              "3 employee profiles incomplete",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}