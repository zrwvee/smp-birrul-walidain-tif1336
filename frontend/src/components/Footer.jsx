import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Brand } from "./Navbar";
import { apiFetch } from "../api/client";
export default function Footer() {
  const [p, set] = useState(),
    [links, setLinks] = useState();
  useEffect(() => {
    apiFetch("/profil/")
      .then(set)
      .catch(() => set(null));
    apiFetch("/tautan/")
      .then(setLinks)
      .catch(() => setLinks(null));
  }, []);
  return (
    <footer>
      <div className="frame">
        <div>
          <Brand />
          {p === undefined ? (
            <p>Memuat profil…</p>
          ) : p === null ? (
            <p>
              Profil gagal dimuat. Kontak berikut berasal dari arsip sekolah.
            </p>
          ) : null}
          <p>
            {p?.alamat ||
              "Jalan Tuntang No. 5, Cantel Wetan, Sragen Tengah, Jawa Tengah"}
          </p>
        </div>
        <div>
          <strong>Hubungi sekolah</strong>
          <a
            href={"mailto:" + (p?.email || "smpbirrulwalidainsragen@gmail.com")}
          >
            {p?.email || "smpbirrulwalidainsragen@gmail.com"}
          </a>
          <a
            href={
              "tel:" + (p?.telepon || "+622718823600").replace(/[^+0-9]/g, "")
            }
          >
            {p?.telepon || "(0271) 8823600"}
          </a>
          <Link to="/kontak">Kirim pesan →</Link>
        </div>
        <div>
          <strong>Tautan terkait</strong>
          {links === undefined ? (
            <p>Memuat tautan…</p>
          ) : links === null ? (
            <p>Daftar tautan gagal dimuat.</p>
          ) : null}
          {(links?.length
            ? links
            : [
                {
                  url: "https://smpbirrulwalidainsragen.sch.id/",
                  nama: "Situs resmi sekolah",
                },
              ]
          ).map((t) => (
            <a href={t.url} key={t.url} target="_blank" rel="noreferrer">
              {t.nama}
            </a>
          ))}
        </div>
        <small className="credit">
          Proyek kuliah Pemrograman Web Berbasis Framework (TIF1336). Situs ini
          bukan situs resmi sekolah. Foto dan logo bersumber dari{" "}
          <a href="https://smpbirrulwalidainsragen.sch.id/">
            SMP Birrul Walidain Muhammadiyah Sragen
          </a>
          .
          <br />
          <a href="https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg">
            <img
              width="48"
              height="48"
              style={{
                display: "inline",
                background: "white",
                marginRight: 12,
              }}
              src="/muhammadiyah.svg"
              alt="Muhammadiyah"
            />
            Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via
            Wikimedia Commons
          </a>
          , lisensi{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">
            CC BY-SA 4.0
          </a>
        </small>
      </div>
    </footer>
  );
}
