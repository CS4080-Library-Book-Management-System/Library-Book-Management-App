import { defaultBooks, type Book } from "../sampledata/books";
import { defaultStudents, type Student } from "../sampledata/students";

const BOOKS_KEY = "lbm_books";
const STUDENTS_KEY = "lbm_students";
const BOOKS_VERSION = "v2"; // bump when you change sampledata

export function loadBooks() {
  const raw = localStorage.getItem(BOOKS_KEY);
  const ver = localStorage.getItem(BOOKS_KEY + "_v");
  if (!raw || ver !== BOOKS_VERSION) {
    localStorage.setItem(BOOKS_KEY, JSON.stringify(defaultBooks));
    localStorage.setItem(BOOKS_KEY + "_v", BOOKS_VERSION);
    return defaultBooks;
  }
  return JSON.parse(raw);
}
export function saveBooks(list: Book[]) {
  localStorage.setItem(BOOKS_KEY, JSON.stringify(list));
}
export function loadStudents(): Student[] {
  const raw = localStorage.getItem(STUDENTS_KEY);
  return raw ? (JSON.parse(raw) as Student[]) : defaultStudents;
}
export function saveStudents(list: Student[]) {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(list));
}
