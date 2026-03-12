import { Users, UserPlus, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import StatsCard from "../components/StatsCard";
import { getAllEmployees } from "../services/employeeService";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await getAllEmployees();
      setEmployees(data);
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    }
  };

  const totalEmployees = employees.length;
  const emailCount = employees.filter((e) => e.email).length;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-r from-brand-700 via-brand-600 to-brand-500 p-6 text-white shadow-soft">
        <h1 className="text-3xl font-bold">Modern Employee Dashboard</h1>
        <p className="mt-2 max-w-2xl text-sm text-white/90">
          Manage employee details with a clean, beautiful, and professional dashboard.
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StatsCard
          title="Total Employees"
          value={totalEmployees}
          subtitle="Current employee records in system"
          icon={<Users size={22} />}
        />
        <StatsCard
          title="New Records Ready"
          value="+"
          subtitle="Use Add Employee to create a new record"
          icon={<UserPlus size={22} />}
        />
        <StatsCard
          title="Emails Available"
          value={emailCount}
          subtitle="Employees having valid email entries"
          icon={<Mail size={22} />}
        />
      </section>
    </div>
  );
}