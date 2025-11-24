// ===== src/sampledata/students.ts =====
export type Student = {
  id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  class: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
};

export const defaultStudents: Student[] = [
  {
    id: "S001",
    firstName: "Charlie",
    middleName: "Ray",
    lastName: "Davis",
    class: "11",
    address: "102 Elm St",
    city: "Phoenix",
    state: "AZ",
    pincode: "85001",
    phone: "6025553456",
  },
  {
    id: "S002",
    firstName: "Alice",
    middleName: "",
    lastName: "Nguyen",
    class: "10",
    address: "77 Olive Ave",
    city: "Pomona",
    state: "CA",
    pincode: "91768",
    phone: "9095551122",
  },
];
