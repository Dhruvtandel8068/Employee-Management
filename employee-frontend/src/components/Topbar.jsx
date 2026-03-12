import { Bell, Search, UserCircle2 } from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Employee Management</h2>
          <p className="text-sm text-slate-500">Manage your workforce efficiently</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 md:flex">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <button className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 hover:bg-slate-100">
            <Bell size={18} />
          </button>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-3 py-2">
            <UserCircle2 size={28} className="text-blue-600" />
            <div className="hidden md:block">
              <p className="text-sm font-semibold text-slate-900">Admin</p>
              <p className="text-xs text-slate-500">HR Manager</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}