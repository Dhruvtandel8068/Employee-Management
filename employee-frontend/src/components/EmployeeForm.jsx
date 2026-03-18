import { useState } from "react";

const defaultData = {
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
  status: "ACTIVE",
  profileImage: "",
  emergencyContact: "",
};

export default function EmployeeForm({ initialData, onSubmit, submitting }) {
  const [formData, setFormData] = useState({
    ...defaultData,
    ...initialData,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.employeeId.trim()) newErrors.employeeId = "Employee ID is required";
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.department.trim()) newErrors.department = "Department is required";
    if (!formData.designation.trim()) newErrors.designation = "Designation is required";
    if (!formData.salary || Number(formData.salary) <= 0) newErrors.salary = "Salary must be greater than 0";
    if (!formData.joiningDate) newErrors.joiningDate = "Joining date is required";
    if (!formData.gender.trim()) newErrors.gender = "Gender is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.emergencyContact.trim())
      newErrors.emergencyContact = "Emergency contact is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      ...formData,
      salary: Number(formData.salary),
    });
  };

  const renderError = (key) =>
    errors[key] ? <p className="mt-1 text-sm text-red-500">{errors[key]}</p> : null;

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-slate-900">
          {initialData ? "Edit Employee" : "Add New Employee"}
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Fill the complete employee information for a more professional record.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="label">Employee ID</label>
          <input
            type="text"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            placeholder="EMP001"
            className="input"
          />
          {renderError("employeeId")}
        </div>

        <div>
          <label className="label">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            className="input"
          />
          {renderError("name")}
        </div>

        <div>
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="employee@email.com"
            className="input"
          />
          {renderError("email")}
        </div>

        <div>
          <label className="label">Phone</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            className="input"
          />
          {renderError("phone")}
        </div>

        <div>
          <label className="label">Department</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="HR / IT / Finance"
            className="input"
          />
          {renderError("department")}
        </div>

        <div>
          <label className="label">Designation</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="Software Engineer"
            className="input"
          />
          {renderError("designation")}
        </div>

        <div>
          <label className="label">Salary</label>
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="50000"
            className="input"
          />
          {renderError("salary")}
        </div>

        <div>
          <label className="label">Joining Date</label>
          <input
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
            className="input"
          />
          {renderError("joiningDate")}
        </div>

        <div>
          <label className="label">Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="select"
          >
            <option value="">Select gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
          {renderError("gender")}
        </div>

        <div>
          <label className="label">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="select"
          >
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
            <option value="ON_LEAVE">ON_LEAVE</option>
          </select>
        </div>

        <div>
          <label className="label">Profile Image URL</label>
          <input
            type="text"
            name="profileImage"
            value={formData.profileImage}
            onChange={handleChange}
            placeholder="https://..."
            className="input"
          />
        </div>

        <div>
          <label className="label">Emergency Contact</label>
          <input
            type="text"
            name="emergencyContact"
            value={formData.emergencyContact}
            onChange={handleChange}
            placeholder="Emergency contact number"
            className="input"
          />
          {renderError("emergencyContact")}
        </div>

        <div className="md:col-span-2">
          <label className="label">Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter address"
            rows="4"
            className="textarea"
          />
          {renderError("address")}
        </div>
      </div>

      <div className="mt-8">
        <button type="submit" disabled={submitting} className="btn-primary min-w-[170px]">
          {submitting ? "Saving..." : initialData ? "Update Employee" : "Create Employee"}
        </button>
      </div>
    </form>
  );
}