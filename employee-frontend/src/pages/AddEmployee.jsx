import { useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { createEmployee } from "../services/employeeService";
import { useState } from "react";

export default function AddEmployee() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setSubmitting(true);
      await createEmployee(formData);
      navigate("/employees");
    } catch (error) {
      console.error("Error creating employee:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <EmployeeForm onSubmit={handleSubmit} submitting={submitting} />
    </div>
  );
}