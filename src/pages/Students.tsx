// ===== src/pages/Students.tsx =====
import { useEffect, useMemo, useState } from "react";
import { loadStudents, loadBooks, saveStudents } from "../lib/dataStore";
import type { Student } from "../sampledata/students";
import type { Book } from "../sampledata/books";
import { Link } from "react-router-dom";
import { Modal } from "../components/Modal";
import Toast from "../components/Toast";
import { useLocation } from "react-router-dom";

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);

  useEffect(() => {
    setStudents(loadStudents());
    setBooks(loadBooks());
  }, []);

  const { search } = useLocation();
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  // show toast when coming back from add/edit
  useEffect(() => {
    const t = new URLSearchParams(search).get("toast");
    if (t === "student-added" || t === "student-updated") {
      setToastMsg(
        t === "student-added"
          ? "Student added successfully."
          : "Student updated successfully."
      );
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [search]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return students;
    return students.filter((s) =>
      [
        s.firstName,
        s.middleName || "",
        s.lastName,
        s.city,
        s.id,
        s.class,
        s.phone,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [students, query]);

  function openBooksModal(student: Student) {
    setCurrentStudent(student);
    setOpen(true);
  }

  const currentBorrowed = useMemo(() => {
    if (!currentStudent) return [] as Book[];
    return books
      .filter((b) => b.assignedToStudentId === currentStudent.id)
      .sort((a, b) => {
        const da = a.assignedAt ? Date.parse(a.assignedAt) : 0;
        const db = b.assignedAt ? Date.parse(b.assignedAt) : 0;
        return db - da; // newest first
      });
  }, [books, currentStudent]);

  function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this student?")) return;
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
    saveStudents(updated);
  }

  return (
    <div className="space-y-4">
      <Toast message={toastMsg} show={showToast} />
      <h2 className="text-2xl font-bold text-emerald-700">Students List</h2>

      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Search by any field"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-md px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      <div className="overflow-hidden border rounded-xl">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="text-sm font-semibold text-left bg-slate-50 text-slate-700">
            <tr>
              <th className="px-4 py-3">First Name</th>
              <th className="px-4 py-3">Middle Name</th>
              <th className="px-4 py-3">Last Name</th>
              <th className="px-4 py-3">Student ID</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Class</th>
              <th className="px-4 py-3">Assigned Books</th>
              <th className="px-4 py-3">Edit</th>
              <th className="px-4 py-3">Delete</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100">
            {filtered.map((s) => {
              const count = books.filter(
                (b) => b.assignedToStudentId === s.id
              ).length;
              return (
                <tr key={s.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-2">{s.firstName}</td>
                  <td className="px-4 py-2">{s.middleName || "—"}</td>
                  <td className="px-4 py-2">{s.lastName}</td>
                  <td className="px-4 py-2">{s.id}</td>
                  <td className="px-4 py-2">{s.city}</td>
                  <td className="px-4 py-2">{s.phone}</td>
                  <td className="px-4 py-2">{s.class}</td>
                  <td className="px-4 py-2">
                    {count > 0 ? (
                      <button
                        onClick={() => openBooksModal(s)}
                        className="underline text-emerald-700 hover:text-emerald-800"
                      >
                        Books
                      </button>
                    ) : (
                      <span className="text-slate-400">—</span>
                    )}
                  </td>

                  <td className="px-4 py-2">
                    <Link
                      to={`/edit-student/${s.id}`}
                      className="px-2 py-1 rounded-md text-emerald-700 hover:bg-emerald-50"
                    >
                      ✏️
                    </Link>
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleDelete(s.id)}
                      className="px-2 py-1 text-red-600 rounded-md hover:bg-red-50"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title={
            currentStudent
              ? `List of Books Issued to ${currentStudent.firstName}`
              : "Issued Books"
          }
        >
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="font-semibold text-left bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-2">#</th>
                  <th className="px-4 py-2">Book Name</th>
                  <th className="px-4 py-2">Issued Date</th>
                  <th className="px-4 py-2">Author</th>
                  <th className="px-4 py-2">Publisher</th>
                  <th className="px-4 py-2">ISBN</th>
                </tr>
              </thead>
              <tbody>
                {currentBorrowed.map((b, i) => (
                  <tr key={b.id} className="border-t">
                    <td className="px-4 py-2">{i + 1}</td>
                    <td className="px-4 py-2">{b.title}</td>
                    <td className="px-4 py-2">
                      {b.assignedAt
                        ? new Date(b.assignedAt).toLocaleDateString()
                        : "—"}
                    </td>
                    <td className="px-4 py-2">{b.author}</td>
                    <td className="px-4 py-2">{b.publisher}</td>
                    <td className="px-4 py-2">{b.isbn}</td>
                  </tr>
                ))}
                {currentBorrowed.length === 0 && (
                  <tr>
                    <td className="px-4 py-4 text-slate-500" colSpan={6}>
                      No books currently issued.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Modal>
      </div>
    </div>
  );
}
