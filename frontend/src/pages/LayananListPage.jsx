// frontend/src/pages/LayananListPage.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api/client";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";

export default function LayananListPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Program & Layanan — SMP Birrul Walidain";
    apiFetch("/layanan/").then(setItems).catch((e) => setError(e.message));
  }, []);

  if (error) return <ErrorState message={error} />;
  if (!items) return <LoadingState />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-[#045938]">Program & Layanan</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/layanan/${item.slug}`}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#0b875b]"
          >
            {item.gambar && (
              <img src={item.gambar} alt={item.nama} className="mb-4 h-40 w-full rounded-lg object-cover" />
            )}
            <h2 className="text-lg font-bold text-slate-900">{item.nama}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.ringkasan}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}