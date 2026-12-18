import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api/client";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";

export default function HomePage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Beranda — SMP Birrul Walidain Muhammadiyah Sragen";
    Promise.all([
      apiFetch("/profil/"),
      apiFetch("/layanan/"),
      apiFetch("/berita/?page=1"),
      apiFetch("/agenda/?waktu=akan-datang"),
    ])
      .then(([profil, layanan, berita, agenda]) => {
        setData({
          profil,
          layanan: layanan.slice(0, 3),
          berita: (berita.results || []).slice(0, 3),
          agenda: agenda.slice(0, 3),
        });
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <ErrorState message={error} />;
  if (!data) return <LoadingState />;

  const { profil, layanan, berita, agenda } = data;

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#045938] via-[#066d46] to-[#0b875b] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider text-[#f6d365] uppercase">
              {profil.organisasi_induk}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              {profil.nama}
            </h1>
            <p className="mt-4 text-base text-emerald-50/90 md:text-lg">{profil.tagline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/profil"
                className="rounded-lg bg-[#d4a017] px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-[#c19112]"
              >
                Kenali Sekolah
              </Link>
              <Link
                to="/kontak"
                className="rounded-lg border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1">
            {profil.angka_penting?.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
              >
                <p className="text-2xl font-extrabold text-[#f6d365]">{item.nilai}</p>
                <p className="text-sm text-emerald-50">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Program */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#045938]">Program & Layanan</h2>
            <p className="text-sm text-slate-600">Pendidikan karakter dan unggulan sekolah.</p>
          </div>
          <Link to="/layanan" className="text-sm font-semibold text-[#0b875b] hover:underline">
            Lihat semua →
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {layanan.map((item) => (
            <Link
              key={item.id}
              to={`/layanan/${item.slug}`}
              className="group rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#0b875b]"
            >
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#045938]">
                {item.nama}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{item.ringkasan}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3 Berita */}
      <section className="bg-[#f4f7f5] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold text-[#045938]">Berita Terbaru</h2>
            <Link to="/berita" className="text-sm font-semibold text-[#0b875b] hover:underline">
              Semua berita →
            </Link>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {berita.map((b) => (
              <Link
                key={b.id}
                to={`/berita/${b.slug}`}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                {b.gambar_sampul && (
                  <img src={b.gambar_sampul} alt={b.judul} className="h-44 w-full object-cover" />
                )}
                <div className="p-5">
                  <p className="text-xs font-medium text-[#0b875b]">{b.tanggal_terbit}</p>
                  <h3 className="mt-1 font-bold text-slate-900">{b.judul}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">{b.ringkasan}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Agenda */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-[#045938]">Agenda Mendatang</h2>
          <Link to="/agenda" className="text-sm font-semibold text-[#0b875b] hover:underline">
            Lihat agenda →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {agenda.map((a) => (
            <div key={a.id} className="rounded-xl border-l-4 border-[#d4a017] bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-[#0b875b]">
                {new Date(a.waktu_mulai).toLocaleString("id-ID")}
              </p>
              <h3 className="mt-1 font-bold text-slate-900">{a.nama_kegiatan}</h3>
              <p className="mt-1 text-sm text-slate-600">{a.tempat}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}