import { useAuth } from "../context/AuthContext";

export default function MyProfile() {
  const { user } = useAuth();

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Name</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">{user?.name}</h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Email</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">{user?.email}</h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Role</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">{user?.role}</h3>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Status</p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">Active</h3>
        </div>
      </div>
    </div>
  );
}