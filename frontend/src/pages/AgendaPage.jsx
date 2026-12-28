import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";

export default function AgendaPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Agenda — SMP Birrul Walidain Muhammadiyah Sragen";
    Promise.all([
      apiFetch("/agenda/?waktu=akan-datang"),
      apiFetch("/agenda/?waktu=selesai"),
    ])
      .then(([akanDatang, selesai]) => setData({ akanDatang, selesai }))
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <ErrorState message={error} />;
  if (!data) return <LoadingState />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="kicker mb-3">Kalender sekolah</p>
      <h1 className="text-3xl font-extrabold text-[#045938]">
        Agenda Kegiatan
      </h1>
      <img
        src="/sekolah/lapangan.jpeg"
        alt="Kegiatan siswa di lapangan"
        className="w-full mt-7 h-56 object-cover rounded-3xl"
      />

      <h2 className="mt-8 text-xl font-bold text-slate-900">Akan Datang</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {data.akanDatang.map((a) => (
          <div
            key={a.id}
            className="rounded-xl border-l-4 border-[#045938] bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-semibold text-[#0b875b]">
              {new Date(a.waktu_mulai).toLocaleString("id-ID")}
            </p>
            <h3 className="mt-1 font-bold text-slate-900">{a.nama_kegiatan}</h3>
            <p className="text-sm text-slate-600">Tempat: {a.tempat}</p>
            {a.keterangan && (
              <p className="mt-2 text-sm text-slate-700">{a.keterangan}</p>
            )}
          </div>
        ))}
        {data.akanDatang.length === 0 && (
          <p className="text-sm text-slate-500">Belum ada agenda mendatang.</p>
        )}
      </div>

      <h2 className="mt-12 text-xl font-bold text-slate-900">
        Sudah Terlaksana
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {!data.selesai.length && (
          <p className="text-sm text-slate-500">Belum ada arsip agenda.</p>
        )}
        {data.selesai.map((a) => (
          <div
            key={a.id}
            className="rounded-xl border-l-4 border-slate-300 bg-white p-5 shadow-sm"
          >
            <p className="text-xs font-semibold text-slate-500">
              {new Date(a.waktu_mulai).toLocaleString("id-ID")}
            </p>
            <h3 className="mt-1 font-bold text-slate-800">{a.nama_kegiatan}</h3>
            <p className="text-sm text-slate-600">Tempat: {a.tempat}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
