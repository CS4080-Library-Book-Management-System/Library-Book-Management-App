import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadBooks, saveBooks, loadStudents } from "../lib/dataStore";
import type { Book } from "../sampledata/books";
import type { Student } from "../sampledata/students";

export default function IssueBook() {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedBookId, setSelectedBookId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  useEffect(() => {
    setBooks(loadBooks());
    setStudents(loadStudents());
  }, []);

  const availableBooks = books.filter((b) => !b.assignedToStudentId);
  const selectedBook = books.find((b) => String(b.id) === selectedBookId);
  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  function handleIssue(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBookId || !selectedStudentId)
      return alert("Please select both book and student.");

    const updatedBooks = books.map((b) =>
      b.id === Number(selectedBookId)
        ? {
            ...b,
            assignedToStudentId: selectedStudentId,
            assignedAt: new Date().toISOString(),
          }
        : b
    );

    saveBooks(updatedBooks);
    navigate("/dashboard?toast=book-issued", { replace: true });
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="mb-6 text-2xl font-bold text-emerald-700">
        Issue Book to Student
      </h2>
      <form onSubmit={handleIssue} className="space-y-6">
        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">
            Select Book
          </label>
          <select
            value={selectedBookId}
            onChange={(e) => setSelectedBookId(e.target.value)}
            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <option value="">Select Book...</option>
            {availableBooks.map((b) => (
              <option key={b.id} value={b.id}>
                {b.title}
              </option>
            ))}
          </select>
          {selectedBook && (
            <div className="mt-3 text-sm text-slate-600">
              <p>
                <strong>Book Name:</strong> {selectedBook.title}
              </p>
              <p>
                <strong>Book Author:</strong> {selectedBook.author}
              </p>
              <p>
                <strong>Book ISBN:</strong> {selectedBook.isbn}
              </p>
            </div>
          )}
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium text-slate-700">
            Select Student
          </label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <option value="">Select Student...</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>{`${s.firstName} ${
                s.middleName || ""
              } ${s.lastName}`}</option>
            ))}
          </select>
          {selectedStudent && (
            <div className="mt-3 text-sm text-slate-600">
              <p>
                <strong>Student Full Name:</strong>{" "}
                {`${selectedStudent.firstName} ${
                  selectedStudent.middleName || ""
                } ${selectedStudent.lastName}`}
              </p>
              <p>
                <strong>Student Class:</strong> {selectedStudent.class}
              </p>
              <p>
                <strong>Student ID:</strong> {selectedStudent.id}
              </p>
            </div>
          )}
        </div>

        <div>
          <button className="w-full py-2 mt-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700">
            Issue Book
          </button>
        </div>
      </form>
    </div>
  );
}
