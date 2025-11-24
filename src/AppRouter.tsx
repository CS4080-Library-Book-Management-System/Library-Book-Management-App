import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./auth";
import Login from "./pages/Login";
import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import EditBook from "./pages/EditBook";
import AddBook from "./pages/AddBook";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import IssueBook from "./pages/IssueBook";
import ReturnBook from "./pages/ReturnBook";
import EditStudent from "./pages/EditStudent";

function RequireAuth() {
  const { isAuthed } = useAuth();
  return isAuthed ? <Outlet /> : <Navigate to="/login" replace />;
}

function PublicOnly() {
  const { isAuthed } = useAuth();
  return isAuthed ? <Navigate to="/dashboard" replace /> : <Outlet />;
}

const router = createBrowserRouter([
  {
    element: <PublicOnly />,
    children: [{ path: "/login", element: <Login /> }],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          { index: true, element: <Navigate to="/dashboard" replace /> },
          { path: "dashboard", element: <Dashboard /> },
          { path: "edit-book/:id", element: <EditBook /> },
          { path: "add-book", element: <AddBook /> },
          { path: "students", element: <Students /> },
          { path: "edit-student/:id", element: <EditStudent /> },
          { path: "add-student", element: <AddStudent /> },
          { path: "issue-book", element: <IssueBook /> },
          { path: "return-book", element: <ReturnBook /> },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to="/dashboard" replace /> },
]);

export default function AppRouter() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
