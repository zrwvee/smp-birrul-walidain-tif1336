import { tanggal } from "../tanggal";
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

      {[
        [data.akanDatang, "Akan Datang", "Belum ada agenda mendatang."],
        [data.selesai, "Sudah Terlaksana", "Belum ada arsip agenda."],
      ].map(([rows, title, empty]) => (
        <section key={title}>
          <h2 className="mt-10 text-xl font-bold text-slate-900">{title}</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {!rows.length && <p>{empty}</p>}
            {rows.map((a) => (
              <article
                key={a.id}
                className="rounded-2xl border-l-4 border-[#0b875b] bg-white p-6 shadow-sm"
              >
                <time className="kicker" dateTime={a.waktu_mulai}>
                  {tanggal(a)}
                </time>
                <h3 className="my-2 font-bold text-lg text-slate-900">
                  {a.nama_kegiatan}
                </h3>
                {a.tempat && a.tempat !== "Belum tersedia" && (
                  <p className="text-sm font-semibold">{a.tempat}</p>
                )}
                <p className="my-3 text-slate-600">{a.keterangan}</p>
                {a.sumber?.startsWith("https://") && (
                  <a
                    className="text-sm font-bold underline underline-offset-4"
                    href={a.sumber}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Baca laporan kegiatan ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
