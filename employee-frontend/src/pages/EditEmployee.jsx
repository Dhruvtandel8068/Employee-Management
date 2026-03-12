import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { getEmployeeById, updateEmployee } from "../services/employeeService";

export default function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const data = await getEmployeeById(id);
      setEmployee(data);
    } catch (error) {
      console.error("Error fetching employee:", error);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await updateEmployee(id, formData);
      navigate("/employees");
    } catch (error) {
      console.error("Error updating employee:", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (!employee) {
    return <div className="card">Loading employee details...</div>;
  }

  return (
    <div>
      <EmployeeForm initialData={employee} onSubmit={handleSubmit} submitting={submitting} />
    </div>
  );
}