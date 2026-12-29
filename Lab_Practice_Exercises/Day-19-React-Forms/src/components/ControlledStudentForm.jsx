import { useState } from 'react';

const ROLL_REGEX = /^[A-Z]{2,4}\d{7}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ControlledStudentForm() {
  const [form, setForm] = useState({ name: '', rollNumber: '', email: '', department: 'Computer Science', gender: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.rollNumber.trim()) next.rollNumber = 'Roll number is required';
    else if (!ROLL_REGEX.test(form.rollNumber.trim().toUpperCase())) next.rollNumber = 'Format must be like CS2024001';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!EMAIL_REGEX.test(form.email.trim())) next.email = 'Enter a valid email address';
    if (!form.department) next.department = 'Department is required';
    if (!form.gender) next.gender = 'Please select gender';
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted({ ...form, rollNumber: form.rollNumber.trim().toUpperCase() });
    } else {
      setSubmitted(null);
    }
  };

  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>Controlled Form (useState)</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Aarav Sharma" />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="field">
          <label>Roll Number</label>
          <input name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="CS2024001" />
          {errors.rollNumber && <span className="error">{errors.rollNumber}</span>}
        </div>
        <div className="field">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="aarav@university.edu" />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="field">
          <label>Department</label>
          <select name="department" value={form.department} onChange={handleChange}>
            <option>Computer Science</option>
            <option>Electronics</option>
            <option>Information Technology</option>
            <option>Mechanical</option>
          </select>
        </div>
        <div className="field">
          <label>Gender</label>
          <div>
            {['Male', 'Female', 'Other'].map((g) => (
              <label key={g} style={{ marginRight: 14 }}>
                <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} /> {g}
              </label>
            ))}
          </div>
          {errors.gender && <span className="error">{errors.gender}</span>}
        </div>
        <button type="submit">Register (Controlled)</button>
      </form>
      {submitted && (
        <div className="result">
          <strong>Submitted Student Details:</strong>
          <div>{submitted.name} ({submitted.rollNumber})</div>
          <div>{submitted.email} • {submitted.department} • {submitted.gender}</div>
        </div>
      )}
    </section>
  );
}
export default ControlledStudentForm;
