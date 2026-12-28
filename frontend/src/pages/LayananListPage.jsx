import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import { kind, Program } from "../components/Program";
import Loading from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
export default function LayananListPage() {
  const [items, set] = useState(null),
    [filter, choose] = useState(0),
    [error, fail] = useState("");
  useEffect(() => {
    document.title = "Program — SMP Birrul Walidain";
    apiFetch("/layanan/")
      .then(set)
      .catch((e) => fail(e.message));
  }, []);
  if (error) return <ErrorState message={error} />;
  if (!items) return <Loading />;
  const visible = items.filter(
    (x) => !filter || (filter === 1 ? kind(x.nama) >= 0 : kind(x.nama) < 0),
  );
  return (
    <section className="frame section">
      <p className="kicker">Pilihan belajar</p>
      <h1>Program sekolah</h1>
      <div className="filters">
        {["Semua", "Kelas unggulan", "Ekstrakurikuler"].map((n, i) => (
          <button key={n} aria-pressed={i === filter} onClick={() => choose(i)}>
            {n}
          </button>
        ))}
      </div>
      <div className="trio">
        {visible.map((item) => (
          <Program key={item.id} item={item} />
        ))}
      </div>
      {!visible.length && <p>Belum ada program dalam kategori ini.</p>}
    </section>
  );
}
