import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

function getStatusClass(status) {
  if (status === "ACTIVE") return "badge badge-active";
  if (status === "INACTIVE") return "badge badge-inactive";
  return "badge badge-leave";
}

export default function EmployeeTable({ employees, onDelete, isAdmin }) {
  return (
    <div className="card overflow-hidden">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Employee Directory</h3>
          <p className="text-sm text-slate-500">Professional employee records list</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[1100px] w-full">
          <thead className="bg-slate-50">
            <tr className="text-left text-sm text-slate-500">
              <th className="px-4 py-4">Emp ID</th>
              <th className="px-4 py-4">Name</th>
              <th className="px-4 py-4">Email</th>
              <th className="px-4 py-4">Phone</th>
              <th className="px-4 py-4">Department</th>
              <th className="px-4 py-4">Designation</th>
              <th className="px-4 py-4">Salary</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Joining Date</th>
              {isAdmin && <th className="px-4 py-4">Actions</th>}
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((emp) => (
                <tr key={emp.id} className="border-t border-slate-100 text-sm text-slate-700">
                  <td className="px-4 py-4 font-semibold">{emp.employeeId || emp.id}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          emp.profileImage?.trim()
                            ? emp.profileImage
                            : `https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name || "Employee")}&background=EEF2FF&color=3730A3`
                        }
                        alt={emp.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-slate-900">{emp.name}</p>
                        <p className="text-xs text-slate-500">{emp.gender || "N/A"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">{emp.email}</td>
                  <td className="px-4 py-4">{emp.phone || "-"}</td>
                  <td className="px-4 py-4">{emp.department || "-"}</td>
                  <td className="px-4 py-4">{emp.designation || "-"}</td>
                  <td className="px-4 py-4">₹ {emp.salary ? Number(emp.salary).toLocaleString() : "-"}</td>
                  <td className="px-4 py-4">
                    <span className={getStatusClass(emp.status || "ACTIVE")}>
                      {emp.status || "ACTIVE"}
                    </span>
                  </td>
                  <td className="px-4 py-4">{emp.joiningDate || "-"}</td>

                  {isAdmin && (
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <button className="rounded-xl bg-slate-100 p-2 text-slate-700 hover:bg-slate-200">
                          <Eye size={16} />
                        </button>

                        <Link
                          to={`/employees/edit/${emp.id}`}
                          className="rounded-xl bg-amber-100 p-2 text-amber-700 hover:bg-amber-200"
                        >
                          <Pencil size={16} />
                        </Link>

                        <button
                          onClick={() => onDelete(emp)}
                          className="rounded-xl bg-red-100 p-2 text-red-700 hover:bg-red-200"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={isAdmin ? 10 : 9}
                  className="px-4 py-12 text-center text-sm text-slate-500"
                >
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