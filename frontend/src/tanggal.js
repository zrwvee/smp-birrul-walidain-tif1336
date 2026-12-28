export function tanggal(a) {
  const jam = a.jam_diketahui !== false;
  return (
    new Date(a.waktu_mulai).toLocaleString("id-ID", {
      timeZone: "Asia/Jakarta",
      dateStyle: "long",
      ...(jam ? { timeStyle: "short" } : {}),
    }) + (jam ? " WIB" : "")
  );
}
