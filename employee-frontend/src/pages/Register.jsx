import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerUser } from "../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(formData.email)) return "Enter a valid email";
    if (!formData.password.trim()) return "Password is required";
    if (formData.password.length < 6) return "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword) return "Passwords do not match";
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      toast.error(validationError);
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      };

      const response = await registerUser(payload);

      if (response?.success === false) {
        const message = response.message || "Registration failed";
        setError(message);
        toast.error(message);
        return;
      }

      toast.success(response?.message || "Registration successful");
      navigate("/login");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Registration failed. Please try again.";

      setError(typeof message === "string" ? message : "Registration failed. Please try again.");
      toast.error(
        typeof message === "string" ? message : "Registration failed. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-purple-50 to-indigo-100 px-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/50 bg-white/70 shadow-2xl backdrop-blur-xl md:grid-cols-2">
        <div className="hidden bg-gradient-to-br from-indigo-950 via-violet-950 to-slate-950 p-10 text-white md:flex md:flex-col md:justify-between">
          <div>
            <div className="inline-flex rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold">
              New Account
            </div>
            <h1 className="mt-8 text-4xl font-bold leading-tight">
              Start managing your workforce beautifully
            </h1>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Register and access a modern employee dashboard with role-based access and
              professional records management.
            </p>
          </div>

          <div className="rounded-3xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">
              Best for resume projects, interview demos and real-world admin workflows.
            </p>
          </div>
        </div>

        <div className="p-8 md:p-10">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 text-center">
              <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
                Create Account
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Register to access your employee system
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
              <div>
                <label className="label">Name</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Enter your name"
                  autoComplete="off"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>

              <div>
                <label className="label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Enter your email"
                  autoComplete="off"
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
                  placeholder="Enter password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, password: e.target.value }))
                  }
                />
              </div>

              <div>
                <label className="label">Confirm Password</label>
                <input
                  type="password"
                  className="input"
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))
                  }
                />
              </div>

              {error && <p className="text-sm font-medium text-red-500">{error}</p>}

              <button type="submit" disabled={submitting} className="btn-primary w-full">
                {submitting ? "Registering..." : "Register"}
              </button>

              <p className="text-center text-sm text-slate-600">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
                  Login
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}