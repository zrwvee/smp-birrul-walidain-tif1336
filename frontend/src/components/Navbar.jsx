import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Beranda" },
  { to: "/profil", label: "Profil" },
  { to: "/layanan", label: "Program" },
  { to: "/berita", label: "Berita" },
  { to: "/agenda", label: "Agenda" },
  { to: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-[#045938] text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-[#045938] ring-2 ring-[#d4a017]">
            BW
          </div>
          <div>
            <p className="text-sm font-bold leading-tight tracking-wide">SMP Birrul Walidain</p>
            <p className="text-xs text-emerald-100">Muhammadiyah Sragen</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition ${
                  isActive ? "bg-white/15 text-[#f6d365]" : "text-white/90 hover:bg-white/10"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/kelola"
            className="ml-2 rounded-md bg-[#d4a017] px-3.5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#c19112]"
          >
            Dashboard
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-white/30 px-3 py-1.5 text-sm md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/15 bg-[#034129] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-white hover:bg-white/10"
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/kelola"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-md bg-[#d4a017] px-3 py-2 text-center text-sm font-semibold text-slate-950"
            >
              Dashboard Pengurus
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}