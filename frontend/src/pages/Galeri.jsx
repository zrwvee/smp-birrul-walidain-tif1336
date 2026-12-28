import { useEffect, useState, useRef } from "react";
import { ArrowLeft, ArrowRight, X, Expand } from "lucide-react";

const list = [
  ["apel.png", "Apel di halaman sekolah"],
  ["teknologi.jpeg", "Presentasi di kelas"],
  ["lapangan.jpeg", "Kegiatan di lapangan"],
  ["internasional.jpg", "Kunjungan belajar"],
  ["bersama.jpeg", "Kebersamaan di halaman sekolah"],
  ["sambutan.png", "Sambutan di depan siswa"],
  ["kampus.png", "Lingkungan sekolah dari udara"],
  ["pertemuan.jpeg", "Pertemuan keluarga sekolah"],
  ["pmr.png", "Kegiatan Palang Merah Remaja"],
];
export function Gallery({ compact = false }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const shift = (d) => setIndex((i) => (i + d + list.length) % list.length);
  return (
    <>
      <div className="photos">
        {list.slice(0, compact ? 3 : list.length).map(([image, title], i) => (
          <button
            key={image}
            onClick={() => {
              setIndex(i);
              dialog.current.showModal();
            }}
          >
            <img loading="lazy" src={"/sekolah/" + image} alt={title} />
            <Expand size={20} />
            <span>{title}</span>
          </button>
        ))}
      </div>
      <dialog
        className="viewer"
        aria-label="Foto sekolah"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") shift(-1);
          if (e.key === "ArrowRight") shift(1);
        }}
      >
        <figure>
          <img
            alt={list[index][1]}
            loading="lazy"
            src={"/sekolah/" + list[index][0]}
          />
          <figcaption>
            <button aria-label="Sebelumnya" onClick={() => shift(-1)}>
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {index + 1} / {list.length} · {list[index][1]}
            </span>
            <button aria-label="Berikutnya" onClick={() => shift(1)}>
              <ArrowRight />
            </button>
          </figcaption>
          <button
            className="dismiss"
            aria-label="Tutup"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </figure>
      </dialog>
    </>
  );
}
export default function Galeri() {
  useEffect(() => {
    document.title = "Galeri — SMP Birrul Walidain";
  }, []);
  return (
    <div className="frame section">
      <p className="kicker">Dokumentasi sekolah</p>
      <h1>Galeri kegiatan</h1>
      <Gallery />
    </div>
  );
}
