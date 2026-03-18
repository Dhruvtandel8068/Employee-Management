import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          {user?.role === "ADMIN" ? "Admin Dashboard" : "User Dashboard"}
        </h2>
        <p className="text-sm text-slate-500">
          Welcome, {user?.name} ({user?.role})
        </p>
      </div>

      <button
        onClick={handleLogout}
        className="rounded-xl bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
      >
        Logout
      </button>
    </header>
  );
}