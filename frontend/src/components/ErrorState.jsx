// frontend/src/components/ErrorState.jsx
export default function ErrorState({
  message = "Gagal menghubungi server API.",
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-800">
        <p className="font-semibold">Terjadi Kendala</p>
        <p className="mt-1 text-sm">
          {message === "Failed to fetch"
            ? "Koneksi ke server terputus. Silakan coba lagi."
            : message}
        </p>
        <button
          className="mt-4 text-sm font-bold underline"
          onClick={() => window.location.reload()}
        >
          Coba lagi
        </button>
      </div>
    </div>
  );
}
