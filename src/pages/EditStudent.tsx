import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { loadStudents, saveStudents } from "../lib/dataStore";
import type { Student } from "../sampledata/students";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    const all = loadStudents();
    const s = all.find((x) => x.id === id);
    if (s) setStudent(s);
  }, [id]);

  function update<K extends keyof Student>(key: K, val: Student[K]) {
    if (!student) return;
    setStudent({ ...student, [key]: val });
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!student) return;
    const all = loadStudents().map((s) => (s.id === student.id ? student : s));
    saveStudents(all);
    navigate("/students?toast=student-updated", { replace: true });
  }

  if (!student) return <div className="text-slate-500">Loading…</div>;

  const input =
    "w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400";

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="mb-4 text-2xl font-bold text-emerald-700">Edit Student</h2>
      <div className="mb-3 text-sm text-slate-500">
        Student ID: <span className="font-semibold">{student.id}</span>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="block">
            <span className="block mb-1 text-sm">First Name</span>
            <input
              className={input}
              value={student.firstName}
              onChange={(e) => update("firstName", e.target.value)}
            />
          </label>
          <label className="block">
            <span className="block mb-1 text-sm">Middle Name</span>
            <input
              className={input}
              value={student.middleName || ""}
              onChange={(e) => update("middleName", e.target.value)}
            />
          </label>
        </div>

        <label className="block">
          <span className="block mb-1 text-sm">Last Name</span>
          <input
            className={input}
            value={student.lastName}
            onChange={(e) => update("lastName", e.target.value)}
          />
        </label>

        <label className="block">
          <span className="block mb-1 text-sm">Class</span>
          <input
            className={input}
            value={student.class}
            onChange={(e) => update("class", e.target.value)}
          />
        </label>

        <label className="block">
          <span className="block mb-1 text-sm">Address</span>
          <input
            className={input}
            value={student.address}
            onChange={(e) => update("address", e.target.value)}
          />
        </label>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="block">
            <span className="block mb-1 text-sm">City</span>
            <input
              className={input}
              value={student.city}
              onChange={(e) => update("city", e.target.value)}
            />
          </label>
          <label className="block">
            <span className="block mb-1 text-sm">State</span>
            <input
              className={input}
              value={student.state}
              onChange={(e) => update("state", e.target.value)}
            />
          </label>
          <label className="block">
            <span className="block mb-1 text-sm">Pincode</span>
            <input
              className={input}
              value={student.pincode}
              onChange={(e) => update("pincode", e.target.value)}
            />
          </label>
        </div>

        <label className="block">
          <span className="block mb-1 text-sm">Phone</span>
          <input
            className={input}
            value={student.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </label>

        <div className="pt-2">
          <button className="px-4 py-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700">
            Update Student
          </button>
        </div>
      </form>
    </div>
  );
}

// ===== Wire-up notes =====
// 1) Add a route in AppRouter.tsx under the protected <Layout/> children:
// { path: 'edit-student/:id', element: <EditStudent /> }
// 2) In Students.tsx replace the Edit button with a <Link to={`/edit-student/${s.id}`}>.
// 3) Optionally, read ?toast=student-updated in Students.tsx to show a success toast like the Dashboard page.
