import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { loadBooks, saveBooks } from "../lib/dataStore";
import type { Book } from "../sampledata/books";

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    const all = loadBooks();
    const found = all.find((b) => String(b.id) === id);
    if (found) setBook(found);
  }, [id]);

  function update<K extends keyof Book>(key: K, val: Book[K]) {
    if (!book) return;
    setBook({ ...book, [key]: val });
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!book) return;
    const all = loadBooks().map((b) => (b.id === book.id ? book : b));
    saveBooks(all);
    // redirect back with toast trigger
    navigate("/dashboard?toast=book-updated", { replace: true });
  }

  if (!book) return <div className="text-slate-500">Loading…</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="mb-4 text-2xl font-bold text-emerald-700">Edit Book</h2>
      <form onSubmit={onSubmit} className="space-y-4">
        <label className="block">
          <span className="block mb-1 text-sm">Name</span>
          <input
            value={book.title}
            onChange={(e) => update("title", e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-400"
          />
        </label>
        <label className="block">
          <span className="block mb-1 text-sm">Author</span>
          <input
            value={book.author}
            onChange={(e) => update("author", e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-400"
          />
        </label>
        <label className="block">
          <span className="block mb-1 text-sm">Publisher</span>
          <input
            value={book.publisher}
            onChange={(e) => update("publisher", e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-400"
          />
        </label>
        <label className="block">
          <span className="block mb-1 text-sm">ISBN</span>
          <input
            value={book.isbn}
            onChange={(e) => update("isbn", e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-emerald-400"
          />
        </label>

        <div className="pt-2">
          <button className="px-4 py-2 font-semibold text-white transition-all rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700">
            Update Book
          </button>
        </div>
      </form>
    </div>
  );
}
