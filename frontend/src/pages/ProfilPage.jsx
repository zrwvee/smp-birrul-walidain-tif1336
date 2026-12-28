import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";

export default function ProfilPage() {
  const [profil, setProfil] = useState(null);
  const [pengurus, setPengurus] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Profil — SMP Birrul Walidain Muhammadiyah Sragen";
    Promise.all([apiFetch("/profil/"), apiFetch("/pengurus/")])
      .then(([p, pg]) => {
        setProfil(p);
        setPengurus(pg);
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <ErrorState message={error} />;
  if (!profil) return <LoadingState />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="kicker mb-3">Mengenal Birrul</p>
      <h1 className="text-3xl font-extrabold text-[#045938]">Profil Sekolah</h1>
      <p className="mt-2 text-slate-600">{profil.tagline}</p>
      <img
        alt="Lingkungan sekolah"
        className="mt-7 w-full rounded-3xl max-h-96 object-cover"
        src={profil.gambar_utama || "/sekolah/kampus.png"}
      />

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <img
            className="mb-6 w-full rounded-xl"
            src="/sekolah/siswa.png"
            alt="Siswa SMP Birrul Walidain dalam berbagai kegiatan"
          />
          <h2 className="text-xl font-bold text-[#045938]">Tentang Kami</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
            {profil.tentang}
          </p>
          <h2 className="mt-6 text-xl font-bold text-[#045938]">Sejarah</h2>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
            {profil.sejarah}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <img
            className="mb-6 w-full rounded-xl"
            src="/sekolah/siswa.png"
            alt="Siswa SMP Birrul Walidain dalam berbagai kegiatan"
          />
          <h2 className="text-xl font-bold text-[#045938]">Visi</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {profil.visi}
          </p>
          <h2 className="mt-6 text-xl font-bold text-[#045938]">Misi</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
            {profil.misi_list?.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ol>
        </div>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-[#045938]">
        Pimpinan & Pengurus
      </h2>
      {!pengurus.length && (
        <p className="mt-3">Data pengurus belum tersedia.</p>
      )}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {pengurus.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm"
          >
            {item.foto ? (
              <img
                src={item.foto}
                alt={item.nama}
                className="mx-auto h-24 w-24 rounded-full object-cover"
              />
            ) : (
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-50 text-xl font-bold text-[#045938]">
                {item.nama.charAt(0)}
              </div>
            )}
            <h3 className="mt-4 font-bold text-slate-900">{item.nama}</h3>
            <p className="text-sm font-medium text-[#0b875b]">{item.jabatan}</p>
            <p className="mt-1 text-xs text-slate-500">
              Periode {item.periode}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
