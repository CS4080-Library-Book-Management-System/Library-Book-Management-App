import { useEffect, useMemo, useState } from "react";
import { loadBooks, loadStudents } from "../lib/dataStore";
import type { Book } from "../sampledata/books";
import type { Student } from "../sampledata/students";
import { Modal } from "../components/Modal";
import Toast from "../components/Toast";
import { Link, useLocation } from "react-router-dom";

export default function Dashboard() {
  const [books, setBooks] = useState<Book[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [q, setQ] = useState("");

  // Student modal state
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"info" | "books">("info");
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);

  // Toast (from edit redirect)
  const { search } = useLocation();
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    const t = new URLSearchParams(search).get("toast");
    if (
      t === "book-updated" ||
      t === "book-added" ||
      t === "book-issued" ||
      t === "book-returned"
    ) {
      setToastMsg(
        t === "book-returned"
          ? "Book returned successfully."
          : t === "book-issued"
          ? "Book issued successfully."
          : t === "book-added"
          ? "Book added successfully."
          : "Book updated successfully."
      );

      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [search]);

  useEffect(() => {
    setBooks(loadBooks());
    setStudents(loadStudents());
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    const list = [...books].sort((a, b) => {
      const da = a.assignedAt ? Date.parse(a.assignedAt) : 0;
      const db = b.assignedAt ? Date.parse(b.assignedAt) : 0;
      return db - da; // newest first
    });
    if (!query) return list;
    return list.filter((b) =>
      [b.title, b.author, b.publisher, b.isbn].some((f) =>
        f.toLowerCase().includes(query)
      )
    );
  }, [books, q]);

  function onStudentClick(studentId: string) {
    const s = students.find((x) => x.id === studentId);
    if (!s) return;
    if (currentStudent && currentStudent.id === s.id && open) {
      // toggle to books view on repeated clicks
      setMode((m) => (m === "info" ? "books" : "info"));
    } else {
      setCurrentStudent(s);
      setMode("info");
      setOpen(true);
    }
  }

  const currentBorrowed = useMemo(() => {
    if (!currentStudent) return [] as Book[];
    return books
      .filter((b) => b.assignedToStudentId === currentStudent.id)
      .sort((a, b) => {
        const da = a.assignedAt ? Date.parse(a.assignedAt) : 0;
        const db = b.assignedAt ? Date.parse(b.assignedAt) : 0;
        return db - da;
      });
  }, [currentStudent, books]);

  return (
    <div className="space-y-4">
      <Toast message={toastMsg} show={showToast} />

      <div className="flex items-center gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by any field"
          className="w-full max-w-md px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      <div className="overflow-hidden border rounded-xl">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr className="text-sm font-semibold text-left text-slate-700">
              <th className="px-4 py-3">Book Name</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Publisher</th>
              <th className="px-4 py-3">ISBN</th>
              <th className="px-4 py-3">Assigned To</th>
              <th className="px-4 py-3">Edit</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100">
            {filtered.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50/60">
                <td className="px-4 py-3">{b.title}</td>
                <td className="px-4 py-3">{b.author}</td>
                <td className="px-4 py-3">{b.publisher}</td>
                <td className="px-4 py-3 whitespace-nowrap">{b.isbn}</td>
                <td className="px-4 py-3">
                  {b.assignedToStudentId ? (
                    <button
                      onClick={() => onStudentClick(b.assignedToStudentId!)}
                      className="underline text-emerald-700 hover:text-emerald-800"
                    >
                      Student
                    </button>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Link
                    to={`/edit-book/${b.id}`}
                    className="px-2 py-1 rounded-lg text-emerald-700 hover:bg-emerald-50"
                    aria-label={`Edit ${b.title}`}
                  >
                    ✏️
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={
          mode === "info"
            ? "Student Information"
            : `List of Books Issued to ${currentStudent?.firstName}`
        }
      >
        {mode === "info" && currentStudent && (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="font-semibold text-left bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Middle Name</th>
                  <th className="px-4 py-2">Last Name</th>
                  <th className="px-4 py-2">Student Id</th>
                  <th className="px-4 py-2">Class</th>
                  <th className="px-4 py-2">Address</th>
                  <th className="px-4 py-2">City</th>
                  <th className="px-4 py-2">State</th>
                  <th className="px-4 py-2">Pincode</th>
                  <th className="px-4 py-2">Phone</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-4 py-2">{currentStudent.firstName}</td>
                  <td className="px-4 py-2">
                    {currentStudent.middleName || "—"}
                  </td>
                  <td className="px-4 py-2">{currentStudent.lastName}</td>
                  <td className="px-4 py-2">{currentStudent.id}</td>
                  <td className="px-4 py-2">{currentStudent.class}</td>
                  <td className="px-4 py-2">{currentStudent.address}</td>
                  <td className="px-4 py-2">{currentStudent.city}</td>
                  <td className="px-4 py-2">{currentStudent.state}</td>
                  <td className="px-4 py-2">{currentStudent.pincode}</td>
                  <td className="px-4 py-2">{currentStudent.phone}</td>
                </tr>
              </tbody>
            </table>
            <div className="mt-4 text-center">
              <button
                onClick={() => setMode("books")}
                className="underline text-emerald-700 hover:text-emerald-800"
              >
                List of books issued to {currentStudent.firstName}
              </button>
            </div>
          </div>
        )}

        {mode === "books" && (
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
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </div>
  );
}
