import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getEmployeeById, updateEmployee } from "../services/employeeService";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const data = await getEmployeeById(id);
        setFormData({
          employeeId: data.employeeId || "",
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          department: data.department || "",
          designation: data.designation || "",
          salary: data.salary || "",
          joiningDate: data.joiningDate || "",
          gender: data.gender || "",
          address: data.address || "",
          emergencyContact: data.emergencyContact || "",
        });
      } catch (error) {
        toast.error("Failed to load employee");
        console.error(error);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateEmployee(id, {
        ...formData,
        salary: Number(formData.salary),
      });
      toast.success("Employee updated successfully");
      navigate("/employees");
    } catch (error) {
      toast.error("Failed to update employee");
      console.error(error);
    }
  };

  if (!formData) {
    return <div className="p-6 text-lg">Loading...</div>;
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold text-slate-900">Edit Employee</h1>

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
          Update Employee
        </button>
      </form>
    </div>
  );
}