import { Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Topbar() {
  const { user } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employee Management System</h1>
          <p className="text-sm text-slate-500">
            Manage employees, profiles and workforce data efficiently
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600">
            <Bell size={18} />
          </button>

          <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm">
            <p className="font-semibold text-slate-900">{user?.name || "User"}</p>
            <p className="text-slate-500">{user?.role || "USER"}</p>
          </div>
        </div>
      </div>
    </header>
  );
}