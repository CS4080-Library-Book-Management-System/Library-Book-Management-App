import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadBooks, loadStudents, saveBooks } from "../lib/dataStore";
import type { Book } from "../sampledata/books";
import type { Student } from "../sampledata/students";

export default function ReturnBook() {
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedBookId, setSelectedBookId] = useState("");

  useEffect(() => {
    setBooks(loadBooks());
    setStudents(loadStudents());
  }, []);

  // Only show books that are currently assigned
  const assignedBooks = books.filter((b) => b.assignedToStudentId);
  const selectedBook = books.find((b) => String(b.id) === selectedBookId);
  const assignedStudent = students.find(
    (s) => s.id === selectedBook?.assignedToStudentId
  );

  function handleReturn(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBook) return alert("Please select a book to return.");

    const updatedBooks = books.map((b) =>
      b.id === selectedBook.id
        ? { ...b, assignedToStudentId: null, assignedAt: undefined }
        : b
    );

    saveBooks(updatedBooks);
    navigate("/dashboard?toast=book-returned", { replace: true });
  }

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="mb-6 text-2xl font-bold text-emerald-700">
        Return Book From Student
      </h2>

      <form onSubmit={handleReturn} className="space-y-6">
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
            {assignedBooks.map((b) => (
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

              {assignedStudent ? (
                <div className="mt-2">
                  <p className="font-medium text-slate-700">
                    Above book is currently assigned to the following student:
                  </p>
                  <p>
                    <strong>Student Full Name:</strong>{" "}
                    {`${assignedStudent.firstName} ${
                      assignedStudent.middleName || ""
                    } ${assignedStudent.lastName}`}
                  </p>
                  <p>
                    <strong>Student Class:</strong> {assignedStudent.class}
                  </p>
                  <p>
                    <strong>Student ID:</strong> {assignedStudent.id}
                  </p>
                </div>
              ) : (
                <p className="mt-2 text-slate-500">
                  This book is not currently assigned to any student.
                </p>
              )}
            </div>
          )}
        </div>

        <div>
          <button className="w-full py-2 mt-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700">
            Return Book
          </button>
        </div>
      </form>
    </div>
  );
}
