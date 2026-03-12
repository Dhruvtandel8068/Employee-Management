import { Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function EmployeeTable({ employees, onDelete }) {
  return (
    <div className="card overflow-hidden">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Employee List</h3>
          <p className="text-sm text-slate-500">All available employees</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-3">
          <thead>
            <tr className="text-left text-sm text-slate-500">
              <th className="px-4">ID</th>
              <th className="px-4">Name</th>
              <th className="px-4">Email</th>
              <th className="px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length > 0 ? (
              employees.map((emp) => (
                <tr key={emp.id} className="rounded-2xl bg-slate-50 text-sm text-slate-700">
                  <td className="px-4 py-4 font-semibold">{emp.id}</td>
                  <td className="px-4 py-4">{emp.name}</td>
                  <td className="px-4 py-4">{emp.email}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/employees/edit/${emp.id}`}
                        className="rounded-xl bg-brand-50 p-2 text-brand-600 hover:bg-brand-100"
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => onDelete(emp)}
                        className="rounded-xl bg-red-50 p-2 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-4 py-10 text-center text-sm text-slate-500">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}