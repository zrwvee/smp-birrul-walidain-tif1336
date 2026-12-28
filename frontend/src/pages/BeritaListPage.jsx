// frontend/src/pages/BeritaListPage.jsx
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiFetch } from "../api/client";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";

export default function BeritaListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 1);
  const q = searchParams.get("q") || "";

  const [input, setInput] = useState(q);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Berita — SMP Birrul Walidain Muhammadiyah Sragen";
    const query = new URLSearchParams();
    query.set("page", String(page));
    if (q) query.set("search", q);

    let live = true;
    setInput(q);
    setError("");
    setData(null);
    apiFetch(`/berita/?${query.toString()}`)
      .then((x) => live && setData(x))
      .catch((e) => live && setError(e.message));
    return () => {
      live = false;
    };
  }, [page, q]);

  const handleSearch = (e) => {
    e.preventDefault();
    const next = new URLSearchParams();
    next.set("page", "1");
    if (input.trim()) next.set("q", input.trim());
    setSearchParams(next);
  };

  const goPage = (p) => {
    const next = new URLSearchParams(searchParams);
    next.set("page", String(p));
    setSearchParams(next);
  };

  if (error) return <ErrorState message={error} />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <p className="kicker mb-3">Kabar sekolah</p>
        <h1 className="text-3xl font-extrabold text-[#045938]">
          Berita & Informasi
        </h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Cari berita"
            placeholder="Cari berita..."
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-[#045938] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#045938] px-4 py-2 text-sm font-semibold text-white hover:bg-[#034129]"
          >
            Cari
          </button>
        </form>
      </div>

      {!data ? (
        <LoadingState />
      ) : (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {data.results?.map((b) => (
              <Link
                key={b.id}
                to={`/berita/${b.slug}`}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {b.gambar_sampul && (
                  <img
                    src={b.gambar_sampul}
                    alt={b.judul}
                    className="h-44 w-full object-cover"
                  />
                )}
                <div className="p-5 border-t-4 border-emerald-700">
                  <p className="text-xs font-medium text-[#0b875b]">
                    {b.tanggal_terbit}
                  </p>
                  <h2 className="mt-1 font-bold text-slate-900">{b.judul}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {b.ringkasan}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {data.results?.length === 0 && (
            <p className="mt-10 text-center text-sm text-slate-500">
              Tidak ada berita ditemukan.
            </p>
          )}

          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              disabled={!data.previous}
              onClick={() => goPage(page - 1)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <span className="text-sm font-medium text-slate-700">
              Halaman {page}
            </span>
            <button
              disabled={!data.next}
              onClick={() => goPage(page + 1)}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </>
      )}
    </div>
  );
}
