import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmployeeTable from "../components/EmployeeTable";
import ConfirmModal from "../components/ConfirmModal";
import { deleteEmployee, getAllEmployees } from "../services/employeeService";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await getAllEmployees();
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteEmployee(selectedEmployee.id);
      setSelectedEmployee(null);
      loadEmployees();
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name?.toLowerCase().includes(search.toLowerCase()) ||
      emp.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employees</h1>
          <p className="text-sm text-slate-500">View, search, edit, and delete employees</p>
        </div>

        <Link to="/employees/add" className="btn-primary">
          Add Employee
        </Link>
      </div>

      <div className="card">
        <input
          type="text"
          placeholder="Search by name or email..."
          className="input max-w-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <EmployeeTable employees={filteredEmployees} onDelete={setSelectedEmployee} />

      <ConfirmModal
        open={!!selectedEmployee}
        title="Delete Employee"
        description={`Are you sure you want to delete ${selectedEmployee?.name}?`}
        onCancel={() => setSelectedEmployee(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}