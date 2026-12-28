// frontend/src/pages/LayananDetailPage.jsx
import { classes, kind } from "../components/Program";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiFetch } from "../api/client";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import NotFoundPage from "./NotFoundPage";

export default function LayananDetailPage() {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    setError("");
    setNotFound(false);
    setItem(null);
    apiFetch(`/layanan/${slug}/`)
      .then((res) => {
        if (!live) return;
        setItem(res);
        document.title = `${res.nama} — SMP Birrul Walidain`;
      })
      .catch(
        (e) =>
          live && (e.status === 404 ? setNotFound(true) : setError(e.message)),
      );
    return () => {
      live = false;
    };
  }, [slug]);
  if (error) return <ErrorState message={error} />;

  if (notFound) return <NotFoundPage />;
  if (!item) return <LoadingState />;

  const foto =
    classes[kind(item.nama)]?.[2] ||
    (/tapak/i.test(item.nama) ? "tapak.png" : null);
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link
        to="/layanan"
        className="text-sm font-semibold text-[#0b875b] hover:underline"
      >
        ← Kembali ke daftar program
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold text-[#045938]">
        {item.nama}
      </h1>
      {!item.deskripsi.includes(item.ringkasan) && (
        <p className="mt-2 text-slate-600">{item.ringkasan}</p>
      )}
      {(item.gambar || foto) && (
        <img
          src={item.gambar || "/sekolah/" + foto}
          style={{ objectPosition: "right center" }}
          alt={item.nama}
          className="mt-6 h-72 w-full rounded-xl object-cover"
        />
      )}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
        {item.deskripsi}
      </div>
    </div>
  );
}
