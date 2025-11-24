import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const ok = await login(email, password);
    setLoading(false);
    if (ok) navigate("/dashboard");
    else setError("Invalid email or password");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <h1 className="flex items-center gap-3 text-[25px] font-extrabold tracking-wide text-transparent uppercase bg-gradient-to-r from-emerald-400 via-green-500 to-lime-500 bg-clip-text">
        <img src="/icon-books.png" alt="Library logo" className="h-7 w-7" />
        Library Book Management System
      </h1>
      <div className="w-full max-w-md p-8 bg-white shadow rounded-2xl">
        <h2 className="mb-6 text-2xl font-bold text-center text-emerald-700">
          Log in to your account
        </h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-sm">
            <span className="block mb-1">Email</span>
            <input
              className="w-full px-3 py-2 border rounded-md shadow-sm outline-none border-slate-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
              type="email"
              placeholder="library@cpp.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm">
            <span className="block mb-1">Password</span>
            <input
              className="w-full px-3 py-2 border rounded-md shadow-sm outline-none border-slate-300 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            disabled={loading}
            className="w-full py-2 mt-2 font-semibold text-white transition-all duration-200 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 disabled:opacity-60"
          >
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
