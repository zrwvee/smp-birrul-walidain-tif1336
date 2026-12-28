import { Link } from "react-router-dom";
import {
  BookOpen,
  Globe2,
  Monitor,
  ArrowUpRight,
  Activity,
} from "lucide-react";
export const classes = [
  [
    "Tahfidz Class Program",
    "TCP",
    "tahfidz.png",
    BookOpen,
    "Belajar membaca, memahami, dan menghafal Al-Qur’an dalam kegiatan sehari-hari.",
  ],
  [
    "International Class Program",
    "ICP",
    "internasional.jpg",
    Globe2,
    "Mengembangkan kemampuan bahasa Inggris melalui pembelajaran dan kunjungan edukatif.",
  ],
  [
    "Information Technology Class Program",
    "ITCP",
    "teknologi.jpeg",
    Monitor,
    "Menjelajahi pemrograman, desain digital, dan teknologi melalui proyek di kelas.",
  ],
];
export const kind = (name) =>
  classes.findIndex(
    ([label, code]) =>
      name?.includes(label) || name?.includes("(" + code + ")"),
  );
export function Program({ item }) {
  const i = kind(item.nama);
  const [label, code, image, Icon] = classes[i] || [
    item.nama,
    "Ekstrakurikuler",
    null,
    Activity,
  ];
  return (
    <Link
      to={item.slug ? "/layanan/" + item.slug : "/layanan"}
      className="program"
    >
      {(item.gambar || image) && (
        <div className="cover">
          <img
            loading="lazy"
            src={item.gambar || "/sekolah/" + image}
            alt=""
            style={{
              objectPosition: i === 0 && !item.gambar ? "right" : "center",
            }}
          />
        </div>
      )}
      <div className="copy">
        <div className="row">
          <span>
            <Icon size={18} />
            {code}
          </span>
          <ArrowUpRight size={22} />
        </div>
        <h3>{label}</h3>
        <p>{item.ringkasan}</p>
      </div>
    </Link>
  );
}
