import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch, clearTokens, getToken } from "../api/client";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [berita, setBerita] = useState([]);
  const [pesan, setPesan] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    judul: "",
    ringkasan: "",
    isi: "",
    tanggal_terbit: new Date().toISOString().slice(0, 10),
    status: "terbit",
  });
  const [file, setFile] = useState(null);

  const loadAll = async () => {
    try {
      const [b, p] = await Promise.all([
        apiFetch("/kelola/berita/"),
        apiFetch("/kelola/pesan/"),
      ]);
      setBerita(b);
      setPesan(p);
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearTokens();
        navigate("/masuk");
      }
    }
  };

  useEffect(() => {
    document.title = "Dashboard Pengurus — SMP Birrul Walidain";
    if (!getToken()) {
      navigate("/masuk");
      return;
    }
    loadAll();
  }, []);

  const handleSaveBerita = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    if (file) fd.append("gambar_sampul", file);

    if (editingId) {
      await apiFetch(`/kelola/berita/${editingId}/`, { method: "PATCH", body: fd });
    } else {
      await apiFetch("/kelola/berita/", { method: "POST", body: fd });
    }
    setEditingId(null);
    setFile(null);
    setForm({
      judul: "",
      ringkasan: "",
      isi: "",
      tanggal_terbit: new Date().toISOString().slice(0, 10),
      status: "terbit",
    });
    loadAll();
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus berita ini?")) return;
    await apiFetch(`/kelola/berita/${id}/`, { method: "DELETE" });
    loadAll();
  };

  const handleMarkRead = async (id) => {
    await apiFetch(`/kelola/pesan/${id}/`, {
      method: "PATCH",
      body: JSON.stringify({ sudah_dibaca: true }),
    });
    loadAll();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-[#045938]">Dashboard Pengurus</h1>
        <button
          onClick={() => {
            clearTokens();
            navigate("/masuk");
          }}
          className="rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50"
        >
          Keluar
        </button>
      </div>

      {/* Form Tambah / Ubah Berita */}
      <form onSubmit={handleSaveBerita} className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-[#045938]">
          {editingId ? "Edit Berita" : "Tambah Berita Baru"}
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <input
            required
            placeholder="Judul Berita"
            value={form.judul}
            onChange={(e) => setForm({ ...form, judul: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="date"
            required
            value={form.tanggal_terbit}
            onChange={(e) => setForm({ ...form, tanggal_terbit: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="Ringkasan singkat"
            value={form.ringkasan}
            onChange={(e) => setForm({ ...form, ringkasan: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2"
          />
          <textarea
            required
            rows={3}
            placeholder="Isi berita lengkap..."
            value={form.isi}
            onChange={(e) => setForm({ ...form, isi: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2"
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="terbit">Terbit</option>
            <option value="draf">Draf</option>
          </select>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-sm"
          />
        </div>
        <button
          type="submit"
          className="mt-4 rounded-lg bg-[#045938] px-5 py-2 text-sm font-semibold text-white hover:bg-[#034129]"
        >
          {editingId ? "Simpan Perubahan" : "Publikasikan / Simpan"}
        </button>
      </form>

      {/* Tabel Berita */}
      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Judul</th>
              <th className="p-3">Tanggal</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {berita.map((b) => (
              <tr key={b.id} className="border-t border-slate-100">
                <td className="p-3 font-medium">{b.judul}</td>
                <td className="p-3">{b.tanggal_terbit}</td>
                <td className="p-3 uppercase text-xs font-bold text-[#0b875b]">{b.status}</td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={() => {
                      setEditingId(b.id);
                      setForm({
                        judul: b.judul,
                        ringkasan: b.ringkasan,
                        isi: b.isi,
                        tanggal_terbit: b.tanggal_terbit,
                        status: b.status,
                      });
                    }}
                    className="text-blue-700 hover:underline"
                  >
                    Ubah
                  </button>
                  <button onClick={() => handleDelete(b.id)} className="text-red-600 hover:underline">
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Daftar Pesan Masuk */}
      <h2 className="mt-10 text-xl font-bold text-[#045938]">Pesan Masuk</h2>
      <div className="mt-4 space-y-3">
        {pesan.map((p) => (
          <div
            key={p.id}
            className={`rounded-xl border p-4 shadow-sm ${
              p.sudah_dibaca ? "border-slate-200 bg-white" : "border-[#d4a017] bg-amber-50/40"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-bold text-slate-900">
                {p.subjek}{" "}
                {!p.sudah_dibaca && (
                  <span className="ml-2 rounded bg-[#d4a017] px-2 py-0.5 text-xs text-slate-950">
                    Baru
                  </span>
                )}
              </p>
              {!p.sudah_dibaca && (
                <button
                  onClick={() => handleMarkRead(p.id)}
                  className="rounded-md bg-[#045938] px-3 py-1 text-xs font-semibold text-white"
                >
                  Tandai Sudah Dibaca
                </button>
              )}
            </div>
            <p className="text-xs text-slate-500">
              {p.nama} ({p.email}) · {new Date(p.waktu_kirim).toLocaleString("id-ID")}
            </p>
            <p className="mt-2 text-sm text-slate-700">{p.pesan}</p>
          </div>
        ))}
      </div>
    </div>
  );
}