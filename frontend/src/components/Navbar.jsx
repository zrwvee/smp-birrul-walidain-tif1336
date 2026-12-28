import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, LayoutDashboard, Mail, Phone, MapPin } from "lucide-react";

const links = {
  "/": "Beranda",
  "/profil": "Profil",
  "/layanan": "Program",
  "/berita": "Berita",
  "/agenda": "Agenda",
  "/galeri": "Galeri",
  "/kontak": "Kontak",
};
export function Brand() {
  return (
    <Link className="brand" to="/">
      <img width="49" height="49" src="/sekolah/logo.png" alt="" />
      <span>
        SMP Birrul Walidain<small>Muhammadiyah Sragen</small>
      </span>
    </Link>
  );
}
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);
  return (
    <>
      <div className="topline">
        <div className="frame">
          <a href="tel:+622718823600">
            <Phone />
            (0271) 8823600
          </a>
          <a href="mailto:smpbirrulwalidainsragen@gmail.com">
            <Mail />
            smpbirrulwalidainsragen@gmail.com
          </a>
          <Link to="/kontak">
            <MapPin />
            Sragen, Jawa Tengah
          </Link>
        </div>
      </div>
      <header
        className="mast"
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <div className="frame">
          <Brand />
          <button
            className="mobileNav"
            aria-label="Menu navigasi"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "show" : ""} onClick={() => setOpen(false)}>
            {Object.entries(links).map(([url, label]) => (
              <NavLink key={url} to={url}>
                {label}
              </NavLink>
            ))}
            <Link className="portal" to="/kelola">
              <LayoutDashboard size={17} /> Dashboard
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
