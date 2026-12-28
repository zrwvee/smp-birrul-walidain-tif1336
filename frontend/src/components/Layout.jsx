import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = pathname.split("/")[1];
    const label =
      {
        profil: "Sejarah, visi, misi dan pengurus",
        layanan: "Program unggulan dan ekstrakurikuler",
        berita: "Berita dan prestasi",
        agenda: "Jadwal dan arsip kegiatan",
        galeri: "Galeri kegiatan",
        kontak: "Alamat dan formulir kontak",
        masuk: "Login pengurus",
        kelola: "Dashboard pengurus",
        "": "Profil dan kegiatan",
      }[route] || "Halaman tidak ditemukan";
    if (
      ["masuk", "kelola"].includes(route) ||
      label === "Halaman tidak ditemukan"
    )
      document.title = label + " — SMP Birrul Walidain";
    document.querySelector('meta[name="description"]').content =
      label + " • SMP Birrul Walidain Muhammadiyah Sragen";
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
