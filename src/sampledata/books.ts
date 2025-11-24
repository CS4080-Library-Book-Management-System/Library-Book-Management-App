export type Book = {
  id: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  assignedToStudentId: string | null;
  assignedAt?: string;
};

export const defaultBooks: Book[] = [
  {
    id: 11,
    title: "The Giver",
    author: "Lois Lowry",
    publisher: "Houghton Mifflin",
    isbn: "9780544336261",
    assignedToStudentId: "S002",
    assignedAt: "2024-06-24T12:00:00Z",
  },
  {
    id: 12,
    title: "Holes",
    author: "Louis Sachar",
    publisher: "Yearling",
    isbn: "9780440414803",
    assignedToStudentId: null,
  },
  {
    id: 13,
    title: "Because of Winn-Dixie",
    author: "Kate DiCamillo",
    publisher: "Candlewick",
    isbn: "9780763616052",
    assignedToStudentId: "S001",
    assignedAt: "2024-06-23T09:45:00Z",
  },
  {
    id: 14,
    title: "Hatchet",
    author: "Gary Paulsen",
    publisher: "Simon & Schuster",
    isbn: "9781416936473",
    assignedToStudentId: null,
  },
  {
    id: 15,
    title: "The Tale of Despereaux",
    author: "Kate DiCamillo",
    publisher: "Candlewick",
    isbn: "9780763625290",
    assignedToStudentId: null,
  },
];
