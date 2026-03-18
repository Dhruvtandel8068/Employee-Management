import { Link } from "react-router-dom";
import { Users, UserPlus, ShieldCheck } from "lucide-react";

export default function AdminDashboard() {
  const cards = [
    {
      title: "Manage Employees",
      desc: "View, update and organize all employee records.",
      icon: <Users size={22} />,
      link: "/employees",
      btn: "View Employees",
    },
    {
      title: "Add New Employee",
      desc: "Create and store a new employee in the system.",
      icon: <UserPlus size={22} />,
      link: "/employees/add",
      btn: "Add Employee",
    },
    {
      title: "Admin Access",
      desc: "You have full control over employee management features.",
      icon: <ShieldCheck size={22} />,
      link: "/dashboard",
      btn: "Admin Panel",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-white/90">
          Manage your employee system with full administrative access.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card, index) => (
          <div
            key={index}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-4 inline-flex rounded-2xl bg-indigo-100 p-3 text-indigo-600">
              {card.icon}
            </div>

            <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{card.desc}</p>

            <Link
              to={card.link}
              className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              {card.btn}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}