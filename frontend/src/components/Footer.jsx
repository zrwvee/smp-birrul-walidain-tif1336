import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Brand } from "./Navbar";
import { apiFetch } from "../api/client";
export default function Footer() {
  const [p, set] = useState({}),
    [links, setLinks] = useState([]);
  useEffect(() => {
    apiFetch("/profil/")
      .then(set)
      .catch(() => {});
    apiFetch("/tautan/")
      .then(setLinks)
      .catch(() => {});
  }, []);
  return (
    <footer>
      <div className="frame">
        <div>
          <Brand />
          <p>
            {p.alamat ||
              "Jalan Tuntang No. 5, Cantel Wetan, Sragen Tengah, Jawa Tengah"}
          </p>
        </div>
        <div>
          <strong>Hubungi sekolah</strong>
          <a
            href={"mailto:" + (p.email || "smpbirrulwalidainsragen@gmail.com")}
          >
            {p.email || "smpbirrulwalidainsragen@gmail.com"}
          </a>
          <a
            href={
              "tel:" + (p.telepon || "+622718823600").replace(/[^+0-9]/g, "")
            }
          >
            {p.telepon || "(0271) 8823600"}
          </a>
          <Link to="/kontak">Kirim pesan →</Link>
        </div>
        <div>
          <strong>Tautan terkait</strong>
          {(links.length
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
        </small>
      </div>
    </footer>
  );
}
