import { Users, LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";

export default function UserDashboard() {
  const cards = [
    {
      title: "Dashboard Access",
      desc: "View your employee system overview.",
      icon: <LayoutDashboard size={22} />,
    },
    {
      title: "Employee List",
      desc: "You can view employee records provided by admin.",
      icon: <Users size={22} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold">User Dashboard</h1>
        <p className="mt-2 text-sm text-white/80">
          Welcome to your workspace. You have limited access.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {cards.map((card, index) => (
          <div
            key={index}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-4 inline-flex rounded-2xl bg-slate-100 p-3 text-slate-700">
              {card.icon}
            </div>

            <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{card.desc}</p>

            {card.title === "Employee List" && (
              <Link
                to="/employees"
                className="mt-5 inline-block rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
              >
                View Employees
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}