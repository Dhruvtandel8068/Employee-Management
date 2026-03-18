import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] bg-gradient-to-r from-slate-950 via-indigo-900 to-violet-900 p-8 text-white shadow-2xl">
        <p className="text-sm text-white/70">
          {user?.role === "ADMIN" ? "Admin Dashboard" : "Employee Dashboard"}
        </p>
        <h1 className="mt-2 text-5xl font-bold">Welcome, {user?.name}</h1>
        <p className="mt-4 text-lg text-white/80">
          Manage your profile, employees, records and important notices.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">My Profile</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">{user?.name}</h3>
          <p className="mt-2 text-sm text-slate-500">View your details</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Attendance</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">24 Days</h3>
          <p className="mt-2 text-sm text-slate-500">This month summary</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Leave Balance</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">08</h3>
          <p className="mt-2 text-sm text-slate-500">Remaining paid leaves</p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-500">Salary Slip</p>
          <h3 className="mt-2 text-3xl font-bold text-slate-900">Available</h3>
          <p className="mt-2 text-sm text-slate-500">Current month</p>
        </div>
      </div>
    </div>
  );
}