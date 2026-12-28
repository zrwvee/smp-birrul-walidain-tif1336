// frontend/src/pages/BeritaDetailPage.jsx
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiFetch } from "../api/client";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import NotFoundPage from "./NotFoundPage";

export default function BeritaDetailPage() {
  const { slug } = useParams();
  const [berita, setBerita] = useState(null);
  const [lainnya, setLainnya] = useState();
  const [notFound, setNotFound] = useState(false);

  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    setError("");
    setNotFound(false);
    setLainnya(undefined);
    setBerita(null);
    apiFetch(`/berita/${slug}/`)
      .then((res) => {
        if (!live) return;
        setBerita(res);
        document.title = `${res.judul} — SMP Birrul Walidain`;
      })
      .catch(
        (e) =>
          live && (e.status === 404 ? setNotFound(true) : setError(e.message)),
      );

    apiFetch("/berita/?page=1")
      .then(
        (res) =>
          live &&
          setLainnya(
            (res.results || []).filter((b) => b.slug !== slug).slice(0, 3),
          ),
      )
      .catch(() => live && setLainnya(null));
    return () => {
      live = false;
    };
  }, [slug]);
  if (error) return <ErrorState message={error} />;

  if (notFound) return <NotFoundPage />;
  if (!berita) return <LoadingState />;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link
        to="/berita"
        className="text-sm font-semibold text-[#0b875b] hover:underline"
      >
        ← Kembali ke berita
      </Link>
      <p className="mt-4 text-sm font-medium text-[#0b875b]">
        {berita.tanggal_terbit}
      </p>
      <h1 className="mt-1 text-3xl font-extrabold text-[#045938]">
        {berita.judul}
      </h1>
      {berita.gambar_sampul && (
        <img
          src={berita.gambar_sampul}
          alt={berita.judul}
          className="mt-6 h-80 w-full rounded-xl object-cover"
        />
      )}
      <article className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
        {berita.isi.split(/(https:\/\/[^\s]+)/g).map((part, i) =>
          part.startsWith("https://") ? (
            <a
              key={i}
              href={part}
              target="_blank"
              rel="noreferrer"
              className="underline text-emerald-800"
            >
              Buka artikel asli ↗
            </a>
          ) : (
            part
          ),
        )}
      </article>

      {lainnya === undefined ? (
        <p>Memuat berita lainnya…</p>
      ) : lainnya === null ? (
        <p>Berita terkait belum dapat dimuat.</p>
      ) : null}
      {lainnya?.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold text-[#045938]">Berita Lainnya</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {lainnya.map((item) => (
              <Link
                key={item.id}
                to={`/berita/${item.slug}`}
                className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 hover:border-[#0b875b]"
              >
                {item.judul}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
