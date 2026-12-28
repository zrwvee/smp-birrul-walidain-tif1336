import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch, setTokens } from "../api/client";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch("/auth/token/", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      setTokens(data.access, data.refresh);
      navigate("/kelola");
    } catch {
      setError(
        "Username atau password salah. Pastikan akun memiliki akses staf.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <img
          className="mb-5 w-14"
          src="/sekolah/logo.png"
          alt="SMP Birrul Walidain"
        />
        <h1 className="text-2xl font-extrabold text-[#045938]">
          Masuk Pengurus
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Kelola berita dan pesan masuk sekolah.
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-5">
          <label className="block text-sm font-medium text-slate-700">
            Username
          </label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#045938] focus:outline-none"
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#045938] focus:outline-none"
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="mt-6 w-full rounded-lg bg-[#045938] py-2.5 text-sm font-bold text-white hover:bg-[#034129] disabled:opacity-50"
        >
          {loading ? "Memproses..." : "Masuk"}
        </button>
      </form>
    </div>
  );
}
