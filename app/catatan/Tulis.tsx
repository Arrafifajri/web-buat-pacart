"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Tulis() {
  const router = useRouter();
  const [status, setStatus] = useState("");
  async function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Menyimpan...");
    try {
      const r = await fetch("/api/catatan", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const d = await r.json();
      setStatus(r.ok ? "Catatan tersimpan." : d.error);
      if (r.ok) { form.reset(); router.refresh(); }
    } catch {
      setStatus("Catatan belum tersimpan. Periksa internetmu.");
    }
  }
  return (
    <form onSubmit={kirim}>
      <h2>Tulis catatan</h2>
      <input name="judul" placeholder="Judul" aria-label="Judul" maxLength={100} required />
      <textarea name="isi" placeholder="Hari ini..." aria-label="Isi catatan" rows={5} maxLength={3000} required />
      <input name="sandi" type="password" placeholder="Kata sandi" aria-label="Kata sandi" required />
      <button>Simpan catatan</button>
      <p role="status">{status}</p>
    </form>
  );
}
