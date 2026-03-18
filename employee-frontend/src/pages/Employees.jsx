import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { deleteEmployee, getAllEmployees } from "../services/employeeService";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const fetchEmployees = async () => {
    try {
      const data = await getAllEmployees(0, 100, search);
      setEmployees(data?.content || []);
    } catch (error) {
      toast.error("Failed to fetch employees");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      toast.success("Employee deleted successfully");
      fetchEmployees();
    } catch (error) {
      toast.error("Failed to delete employee");
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Employees</h1>
            <p className="text-sm text-slate-500">Create, update and delete employee records</p>
          </div>

          <Link
            to="/employees/add"
            className="rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white"
          >
            Add Employee
          </Link>
        </div>

        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mt-6 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
        />
      </div>

      <div className="overflow-x-auto rounded-3xl bg-white p-6 shadow-sm">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="border-b text-left text-sm text-slate-500">
              <th className="py-4">Emp ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((emp) => (
                <tr key={emp.id} className="border-b text-sm text-slate-700">
                  <td className="py-4">{emp.employeeId}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>₹ {emp.salary}</td>
                  <td className="space-x-2">
                    <Link
                      to={`/employees/edit/${emp.id}`}
                      className="rounded-xl bg-amber-100 px-3 py-2 text-amber-700"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="rounded-xl bg-red-100 px-3 py-2 text-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="py-8 text-center text-slate-500">
                  No employees found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}