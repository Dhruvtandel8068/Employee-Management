import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createEmployee } from "../services/employeeService";

export default function AddEmployee() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
    joiningDate: "",
    gender: "",
    address: "",
    emergencyContact: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createEmployee({
        ...formData,
        salary: Number(formData.salary),
      });
      toast.success("Employee added successfully");
      navigate("/employees");
    } catch (error) {
      toast.error("Failed to add employee");
      console.error(error);
    }
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">Add Employee</h1>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        {Object.keys(formData).map((key) => (
          <input
            key={key}
            type={key === "salary" ? "number" : key === "joiningDate" ? "date" : "text"}
            placeholder={key}
            value={formData[key]}
            onChange={(e) => setFormData((prev) => ({ ...prev, [key]: e.target.value }))}
            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
          />
        ))}

        <button className="rounded-2xl bg-indigo-600 px-5 py-3 font-semibold text-white md:col-span-2">
          Save Employee
        </button>
      </form>
    </div>
  );
}