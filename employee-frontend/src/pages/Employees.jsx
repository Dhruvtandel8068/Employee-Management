import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteEmployee, getAllEmployees } from "../services/employeeService";
import { useAuth } from "../context/AuthContext";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const isAdmin = user?.role === "ADMIN";

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await getAllEmployees();
      setEmployees(data || []);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this employee?");
    if (!confirmDelete) return;

    try {
      await deleteEmployee(id);
      fetchEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-white p-6 shadow-sm md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employees</h1>
          <p className="text-sm text-slate-500">
            {isAdmin
              ? "Manage employee records from here."
              : "View employee records shared by admin."}
          </p>
        </div>

        {isAdmin && (
          <Link
            to="/employees/add"
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Add Employee
          </Link>
        )}
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <div className="p-6 text-slate-500">Loading employees...</div>
        ) : employees.length === 0 ? (
          <div className="p-6 text-slate-500">No employees found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Email</th>
                  {isAdmin && (
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-t border-slate-100">
                    <td className="px-6 py-4 text-sm text-slate-700">{employee.id}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">{employee.name}</td>
                    <td className="px-6 py-4 text-sm text-slate-700">{employee.email}</td>

                    {isAdmin && (
                      <td className="px-6 py-4">
                        <div className="flex gap-3">
                          <Link
                            to={`/employees/edit/${employee.id}`}
                            className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-600"
                          >
                            Edit
                          </Link>

                          <button
                            onClick={() => handleDelete(employee.id)}
                            className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}