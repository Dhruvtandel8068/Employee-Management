import { CalendarDays, FileText, UserCircle2, WalletCards } from "lucide-react";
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

export default function UserDashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 p-6">
      <div className="rounded-[32px] bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-900 p-8 text-white shadow-2xl">
        <p className="text-sm text-white/70">Employee Dashboard</p>
        <h1 className="mt-2 text-4xl font-bold">Welcome, {user?.name}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
          View your profile, attendance summary, leave balance, salary information and notices.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="My Profile" value={user?.name || "Employee"} subtitle="View your details" icon={<UserCircle2 size={22} />} />
        <StatCard title="Attendance" value="24 Days" subtitle="This month summary" icon={<CalendarDays size={22} />} />
        <StatCard title="Leave Balance" value="08" subtitle="Remaining paid leaves" icon={<FileText size={22} />} />
        <StatCard title="Salary Slip" value="Available" subtitle="Current month" icon={<WalletCards size={22} />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Self-Service Features</h2>
          <div className="mt-4 space-y-3">
            {[
              "View and update my profile",
              "Track attendance summary",
              "Apply for leave requests",
              "View salary details",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Notices</h2>
          <div className="mt-4 space-y-3">
            {[
              "Salary slips for this month are available",
              "Office holiday on upcoming festival date",
              "Please review your emergency contact details",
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