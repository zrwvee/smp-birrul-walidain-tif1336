import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";

export default function Footer() {
  const [profil, setProfil] = useState(null);
  const [tautan, setTautan] = useState([]);

  useEffect(() => {
    apiFetch("/profil/").then(setProfil).catch(() => {});
    apiFetch("/tautan/").then(setTautan).catch(() => {});
  }, []);

  return (
    <footer className="mt-16 bg-[#034129] text-emerald-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">
            {profil?.nama || "SMP Birrul Walidain Muhammadiyah Sragen"}
          </h3>
          <p className="mt-2 text-sm text-emerald-100/85">
            {profil?.alamat || "Sragen, Jawa Tengah"}
          </p>
          <p className="mt-1 text-sm text-emerald-100/85">
            Email: {profil?.email || "info@smpbirrulwalidainsragen.sch.id"}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-[#f6d365]">
            Tautan Terkait
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            {tautan.map((t) => (
              <li key={t.id}>
                <a
                  href={t.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-100 underline-offset-4 hover:text-white hover:underline"
                >
                  {t.nama}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-xs leading-relaxed text-emerald-100/80">
          <p>
            Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework (TIF1336),
            bukan website resmi SMP Birrul Walidain Muhammadiyah Sragen.
          </p>
          <p className="mt-3">
            Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons,
            lisensi CC BY-SA 4.0.
          </p>
        </div>
      </div>
    </footer>
  );
}