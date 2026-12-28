// frontend/src/components/LoadingState.jsx
export default function LoadingState({ text = "Memuat data..." }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 text-center text-slate-600">
      <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#045938]/20 border-t-[#045938]" />
      <p className="text-sm">{text}</p>
    </div>
  );
}
