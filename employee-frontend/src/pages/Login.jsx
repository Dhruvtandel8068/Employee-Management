import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setSubmitting(true);

      const response = await loginUser({
        email: formData.email.trim(),
        password: formData.password,
      });

      const userData = {
        id: response.id || response.user?.id || null,
        name: response.name || response.user?.name || "User",
        email: response.email || response.user?.email || formData.email,
        role: response.role || response.user?.role || "USER",
        token: response.token || response.jwt || response.accessToken || "",
      };

      login(userData);
      toast.success("Login successful");
      navigate("/dashboard");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        "Invalid email or password";

      setError(typeof message === "string" ? message : "Invalid email or password");
      toast.error(typeof message === "string" ? message : "Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 px-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/50 bg-white/70 shadow-2xl backdrop-blur-xl md:grid-cols-2">
        <div className="hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-10 text-white md:flex md:flex-col md:justify-between">
          <div>
            <div className="inline-flex rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold">
              Dhruv Employee Hub
            </div>
            <h1 className="mt-8 text-4xl font-bold leading-tight">
              Smart employee management for modern teams
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Manage employees, roles, records, salary info, departments and self-service
              workflows from one place.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white/10 p-4">
              <p className="text-2xl font-bold">100+</p>
              <p className="text-sm text-slate-300">Employee records</p>
            </div>
            <div className="rounded-3xl bg-white/10 p-4">
              <p className="text-2xl font-bold">24/7</p>
              <p className="text-sm text-slate-300">Admin access</p>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-10">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 text-center">
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
                Welcome Back
              </h2>
              <p className="mt-2 text-sm text-slate-500">Sign in to continue</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
              <div>
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>

              <div>
                <label className="label">Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, password: e.target.value }))
                  }
                />
              </div>

              {error && <p className="text-sm font-medium text-red-500">{error}</p>}

              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? "Logging in..." : "Login"}
              </button>

              <p className="text-center text-sm text-slate-600">
                Don&apos;t have an account?{" "}
                <Link to="/register" className="font-semibold text-indigo-600 hover:underline">
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}