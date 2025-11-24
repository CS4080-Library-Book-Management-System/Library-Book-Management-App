import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

const nav = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/add-book", label: "Add Book" },
  { to: "/students", label: "Students List" },
  { to: "/add-student", label: "Add Student" },
  { to: "/issue-book", label: "Issue Book" },
  { to: "/return-book", label: "Return Book" },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 bg-white shadow">
        <div className="flex items-center justify-between px-6 py-3 mx-auto max-w-7xl">
          <h1 className="flex items-center gap-3 text-xl font-extrabold tracking-wide text-transparent uppercase bg-gradient-to-r from-emerald-400 via-green-500 to-lime-500 bg-clip-text">
            <img src="/icon-books.png" alt="Library logo" className="h-7 w-7" />
            Library Book Management System
          </h1>
          <div className="text-sm text-slate-600">{user?.email}</div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-0 px-6 py-6 mx-auto max-w-7xl">
        <aside className="col-span-12 md:col-span-3 lg:col-span-2">
          <nav className="p-3 bg-white shadow rounded-2xl">
            <ul className="space-y-1 text-sm">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 font-medium ${
                        isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <button
                  onClick={handleLogout}
                  className="w-full px-3 py-2 font-medium text-left text-red-600 rounded-lg hover:bg-red-50"
                >
                  Logout
                </button>
              </li>
            </ul>
          </nav>
        </aside>
        <main className="col-span-12 md:col-span-9 lg:col-span-10">
          <div className="min-h-[60vh] rounded-2xl bg-white p-6 shadow">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
