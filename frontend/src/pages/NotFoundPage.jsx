import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  useEffect(() => {
    document.title = "404 — Halaman Tidak Ditemukan";
  }, []);
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-[#045938]">404</p>
      <h1 className="mt-3 text-2xl font-bold text-slate-900">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Halaman atau konten yang Anda cari tidak tersedia.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-[#045938] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
