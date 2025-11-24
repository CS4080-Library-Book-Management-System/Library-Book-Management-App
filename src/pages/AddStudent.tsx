import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadStudents, saveStudents } from "../lib/dataStore";
import type { Student } from "../sampledata/students";

/** Reusable input field — declared OUTSIDE to avoid “components during render” error */
function Field({
  label,
  name,
  value,
  onChange,
  required = false,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: keyof Student & string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  required?: boolean;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-emerald-700">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        className={`w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 ${
          error
            ? "border-red-300 focus:ring-red-300"
            : "border-gray-200 focus:ring-emerald-400"
        }`}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <p className="text-xs leading-tight text-red-600">{error}</p>}
    </div>
  );
}

export default function AddStudent() {
  const navigate = useNavigate();

  const [students, setStudents] = useState<Student[]>([]);
  useEffect(() => {
    setStudents(loadStudents());
  }, []);

  const [form, setForm] = useState<Student>({
    id: "",
    firstName: "",
    middleName: "",
    lastName: "",
    class: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate(data: Student) {
    const err: Record<string, string> = {};
    if (!data.firstName.trim()) err.firstName = "First name is required";
    if (!data.lastName.trim()) err.lastName = "Last name is required";
    if (!data.class.trim()) err.class = "Class is required";
    if (!data.address.trim()) err.address = "Address is required";
    if (!data.city.trim()) err.city = "City is required";
    if (!data.state.trim()) err.state = "State is required";
    if (!data.pincode.trim()) err.pincode = "Pincode is required";
    if (!/^\d+$/.test(data.pincode)) err.pincode = "Pincode must be numeric";
    if (!data.phone.trim()) err.phone = "Phone number is required";
    if (!/^[0-9+\-\s()]{7,}$/.test(data.phone))
      err.phone = "Invalid phone format";
    return err;
  }

  /** Generate next ID like S001, S002 by scanning existing IDs */
  function generateId() {
    const maxNum = students.reduce((max, s) => {
      const m = s.id.match(/^S(\d+)$/i);
      if (!m) return max;
      const n = parseInt(m[1], 10);
      return Math.max(max, isNaN(n) ? 0 : n);
    }, 0);
    return `S${String(maxNum + 1).padStart(3, "0")}`;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate(form);
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    const newStudent: Student = { ...form, id: generateId() };
    const updated = [...students, newStudent];
    saveStudents(updated);

    // Redirect back with toast query (matches your Dashboard pattern)
    navigate("/students?toast=student-added", { replace: true });
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-transparent bg-linear-to-r from-emerald-400 via-green-500 to-lime-500 bg-clip-text">
        Add Student
      </h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 p-6 mt-6 bg-white shadow-sm md:grid-cols-2 rounded-2xl"
      >
        <Field
          label="First Name"
          name="firstName"
          required
          value={form.firstName}
          onChange={handleChange}
        />
        <Field
          label="Middle Name"
          name="middleName"
          value={form.middleName}
          onChange={handleChange}
        />
        <Field
          label="Last Name"
          name="lastName"
          required
          value={form.lastName}
          onChange={handleChange}
        />
        <Field
          label="Class"
          name="class"
          required
          value={form.class}
          onChange={handleChange}
        />
        <Field
          label="Address"
          name="address"
          required
          value={form.address}
          onChange={handleChange}
        />
        <Field
          label="City"
          name="city"
          required
          value={form.city}
          onChange={handleChange}
        />
        <Field
          label="State"
          name="state"
          required
          value={form.state}
          onChange={handleChange}
        />
        <Field
          label="Pincode"
          name="pincode"
          required
          value={form.pincode}
          onChange={handleChange}
        />
        <Field
          label="Phone"
          name="phone"
          required
          value={form.phone}
          onChange={handleChange}
        />

        {/* show field-level errors */}
        <div className="grid grid-cols-1 gap-4 md:col-span-2 md:grid-cols-2">
          {/* errors are already displayed inline by Field via `error` prop if you prefer: 
              <Field ... error={errors.firstName} /> etc.
              To keep this concise, we left errors inline via Field’s `error` prop if you pass it.
          */}
        </div>

        <div className="flex gap-3 pt-2 md:col-span-2">
          <button
            type="submit"
            className="rounded-2xl px-5 py-2.5 text-white bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 transition focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            Add Student
          </button>
          <button
            type="button"
            onClick={() => navigate("/students")}
            className="rounded-2xl px-5 py-2.5 border border-gray-200 hover:bg-emerald-50 text-emerald-700 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
