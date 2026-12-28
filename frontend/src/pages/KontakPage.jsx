import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";

export default function KontakPage() {
  const [profil, setProfil] = useState();
  const [form, setForm] = useState({
    nama: "",
    email: "",
    subjek: "",
    pesan: "",
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Kontak — SMP Birrul Walidain Muhammadiyah Sragen";
    apiFetch("/profil/")
      .then(setProfil)
      .catch(() => setProfil(null));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (form.pesan.trim().length < 20) {
      setErrors({ pesan: ["Isi pesan minimal 20 karakter."] });
      return;
    }
    setErrors({});
    setSuccess("");
    setSubmitting(true);
    try {
      const result = await apiFetch("/pesan/", {
        publicRequest: true,
        method: "POST",
        body: JSON.stringify(form),
      });
      if (!result?.id)
        throw new Error("Server belum mengonfirmasi penerimaan pesan.");
      setForm({ nama: "", email: "", subjek: "", pesan: "" });
      setSuccess(
        "Terima kasih. Pesan Anda sudah masuk ke kotak masuk admin sekolah.",
      );
    } catch (err) {
      if (err.status === 400 && err.data) {
        setErrors(err.data);
      } else {
        setErrors({
          non_field:
            err.status === 429
              ? "Batas pengiriman tercapai. Silakan coba lagi nanti."
              : err.message === "Failed to fetch"
                ? "Pengiriman belum terkonfirmasi. Periksa koneksi Anda."
                : err.message,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <p className="kicker mb-3">Kontak sekolah</p>
      <h1 className="text-3xl font-extrabold text-[#045938]">Hubungi Kami</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <img
            src="/sekolah/kampus.png"
            alt="Lingkungan sekolah dari udara"
            className="rounded-xl mb-6 w-full"
          />
          <h2 className="text-xl font-bold text-[#045938]">Informasi Kontak</h2>
          {profil === undefined ? (
            <p>Memuat kontak…</p>
          ) : profil === null ? (
            <p>
              Profil gagal dimuat. Kontak berikut berasal dari arsip sekolah.
            </p>
          ) : null}
          <p className="mt-3 text-sm text-slate-700">
            <strong>Alamat:</strong>{" "}
            {profil?.alamat ||
              "Jalan Tuntang No. 5, Cantel Wetan, Sragen Tengah, Jawa Tengah"}
          </p>
          <p className="mt-2 text-sm text-slate-700">
            <strong>Jam Layanan:</strong>{" "}
            {profil?.jam_layanan || "Hubungi sekolah untuk konfirmasi"}
          </p>
          <p className="mt-2 text-sm text-slate-700">
            <strong>Email:</strong>{" "}
            {profil?.email || "smpbirrulwalidainsragen@gmail.com"}
          </p>
          <p className="mt-2 text-sm text-slate-700">
            <strong>Telepon:</strong> {profil?.telepon || "(0271) 8823600"}
          </p>
        </div>

        <form
          onInput={() => {
            setSuccess("");
            setErrors({});
          }}
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold text-[#045938]">
            Kirim Pesan ke Admin
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Admin membaca pesan Anda melalui dashboard sekolah. Email hanya
            digunakan sebagai identitas pengirim.
          </p>
          {success && (
            <div
              role="status"
              className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800"
            >
              {success}
            </div>
          )}
          {errors.non_field && (
            <div
              role="alert"
              className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {errors.non_field}
            </div>
          )}

          {["nama", "email", "subjek"].map((field) => (
            <div key={field} className="mt-4">
              <label
                htmlFor={field}
                className="block text-sm font-medium capitalize text-slate-700"
              >
                {field}
              </label>
              <input
                id={field}
                required
                disabled={submitting}
                maxLength={{ nama: 120, email: 254, subjek: 200 }[field]}
                type={field === "email" ? "email" : "text"}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#045938] focus:outline-none"
              />
              {errors[field] && (
                <p className="mt-1 text-xs text-red-600">
                  {errors[field].join(" ")}
                </p>
              )}
            </div>
          ))}

          <div className="mt-4">
            <label
              htmlFor="pesan"
              className="block text-sm font-medium text-slate-700"
            >
              Pesan
            </label>
            <textarea
              id="pesan"
              rows={4}
              required
              disabled={submitting}
              minLength={20}
              aria-describedby="petunjuk"
              value={form.pesan}
              onChange={(e) => setForm({ ...form, pesan: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#045938] focus:outline-none"
            />
            <p id="petunjuk" className="mt-1 text-xs text-slate-500">
              Minimal 20 karakter · {form.pesan.trim().length} karakter
            </p>
            {errors.pesan && (
              <p className="mt-1 text-xs text-red-600">
                {errors.pesan.join(" ")}
              </p>
            )}
          </div>

          <button
            disabled={submitting}
            type="submit"
            className="mt-5 w-full rounded-lg bg-[#045938] py-2.5 text-sm font-bold text-white transition hover:bg-[#034129] disabled:opacity-50"
          >
            {submitting ? "Mengirim..." : "Kirim Pesan ke Admin"}
          </button>
        </form>
      </div>
    </div>
  );
}
