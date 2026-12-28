import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Images,
  CalendarDays,
  MapPin,
  Newspaper,
} from "lucide-react";
import { apiFetch } from "../api/client";
import { Program, classes, kind } from "../components/Program";
import { Gallery } from "./Galeri";

const slides = [
  [
    "birrul.png",
    "Dua siswi berseragam kepanduan",
    "Modern, Islami,",
    "Berprestasi.",
    "Kenali Sekolah",
    "/profil",
  ],
  [
    "tahfidz.png",
    "Siswa bersama buku dan Al-Qur’an",
    "Belajar bersama",
    "Al-Qur’an.",
    "Jelajahi Program",
    "/layanan",
  ],
  [
    "tapak.png",
    "Dua siswa berpakaian Tapak Suci",
    "Temukan bakat,",
    "raih prestasi.",
    "Lihat Kegiatan",
    "/galeri",
  ],
];
function Hero() {
  const [slide, set] = useState(0);
  const change = (d) => set((s) => (s + d + slides.length) % slides.length);
  const [img, alt, line, gold, cta, path] = slides[slide];
  return (
    <section
      className="hero"
      aria-label="Sorotan sekolah"
      aria-roledescription="karusel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") change(-1);
        if (e.key === "ArrowRight") change(1);
      }}
    >
      <img
        key={img}
        className="heroPhoto"
        src={"/sekolah/" + img}
        alt={alt}
        fetchPriority="high"
      />
      <div className="frame">
        <div className="intro" aria-live="polite">
          <p className="kicker">Qur’anic Character School</p>
          <h1 key={line}>
            {line}
            <br />
            <em>{gold}</em>
          </h1>
          <p className="school">SMP Birrul Walidain Muhammadiyah Sragen</p>
          <div className="actions">
            <Link to={path}>
              {cta}
              <ArrowRight />
            </Link>
            <Link to="/galeri">
              <Images />
              Galeri Foto
            </Link>
          </div>
        </div>
        <div className="controls">
          <button aria-label="Slide sebelumnya" onClick={() => change(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Slide berikutnya" onClick={() => change(1)}>
            <ArrowRight />
          </button>
          <b>0{slide + 1}</b>
          <div>
            {slides.map((s, i) => (
              <button
                key={s[0]}
                aria-label={"Slide " + (i + 1)}
                aria-pressed={slide === i}
                onClick={() => set(i)}
              />
            ))}
          </div>
          03
        </div>
      </div>
    </section>
  );
}
function Heading({ label, title, to, link }) {
  return (
    <div className="heading">
      <div>
        <p className="kicker">{label}</p>
        <h2>{title}</h2>
      </div>
      <Link to={to}>
        {link}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
function usePublic(endpoint) {
  const [data, set] = useState();
  useEffect(() => {
    let live = true;
    apiFetch(endpoint)
      .then((x) => live && set(x))
      .catch(() => live && set(null));
    return () => {
      live = false;
    };
  }, [endpoint]);
  return data;
}
function Notice({ data, children }) {
  return (
    <p role="status" className="notice">
      {data === undefined
        ? "Memuat data…"
        : data === null
          ? "Data belum dapat dimuat. Silakan muat ulang halaman."
          : children}
    </p>
  );
}
export default function HomePage() {
  useEffect(() => {
    document.title = "Beranda — SMP Birrul Walidain Muhammadiyah Sragen";
  }, []);
  const programs = usePublic("/layanan/");
  const berita = usePublic("/berita/?page=1");
  const agenda = usePublic("/agenda/?waktu=akan-datang");
  return (
    <>
      <Hero />
      <section className="frame section">
        <Heading
          label="Pilihan belajar"
          title="Program unggulan"
          to="/layanan"
          link="Semua program"
        />
        <div className="trio">
          {classes.map(([nama, , , , ringkasan], i) => (
            <Program
              key={nama}
              item={
                programs?.find((x) => kind(x.nama) === i) || { nama, ringkasan }
              }
            />
          ))}
        </div>
      </section>
      <section className="tint">
        <div className="frame section">
          <Heading
            label="Kabar sekolah"
            title="Berita terbaru"
            to="/berita"
            link="Semua berita"
          />
          {berita?.results?.length ? (
            <div className="trio">
              {berita.results.slice(0, 3).map((b) => (
                <Link key={b.id} className="post" to={"/berita/" + b.slug}>
                  {b.gambar_sampul && (
                    <img src={b.gambar_sampul} loading="lazy" alt="" />
                  )}
                  <time>
                    <Newspaper size={17} />
                    {new Date(
                      b.tanggal_terbit + "T00:00:00",
                    ).toLocaleDateString("id-ID", { dateStyle: "long" })}
                  </time>
                  <h3>{b.judul}</h3>
                  <p>{b.ringkasan}</p>
                  <ArrowRight />
                </Link>
              ))}
            </div>
          ) : (
            <Notice data={berita}>Belum ada berita terbit.</Notice>
          )}
        </div>
      </section>
      <section className="frame section">
        <Heading
          label="Di balik kelas"
          title="Galeri kegiatan"
          to="/galeri"
          link="Semua foto"
        />
        <Gallery compact />
      </section>
      <section className="frame section events">
        <Heading
          label="Kalender sekolah"
          title="Agenda mendatang"
          to="/agenda"
          link="Semua agenda"
        />
        {agenda?.length ? (
          agenda.slice(0, 3).map((a) => (
            <Link key={a.id} to="/agenda">
              <CalendarDays />
              {new Date(a.waktu_mulai).toLocaleString("id-ID", {
                timeZone: "Asia/Jakarta",
              })}{" "}
              WIB <strong>{a.nama_kegiatan}</strong>
              <MapPin />
              {a.tempat}
            </Link>
          ))
        ) : (
          <Notice data={agenda}>Belum ada agenda mendatang.</Notice>
        )}
      </section>
    </>
  );
}
