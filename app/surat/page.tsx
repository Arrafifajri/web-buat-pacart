"use client";
import { useState } from "react";
import { isi } from "../../lib/isi";

export default function Surat() {
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState("");
  const [status, setStatus] = useState("");
  async function kirim(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Mengirim...");
    try {
      const r = await fetch("/api/pesan", { method: "POST", body: JSON.stringify({ pesan }) });
      const d = await r.json();
      setStatus(r.ok ? "Terkirim. Aku akan membacanya." : d.error);
      if (r.ok) setPesan("");
    } catch {
      setStatus("Pesan belum terkirim. Periksa internetmu.");
    }
  }
  if (!buka) return <section className="amplop"><h1>Ada surat untukmu</h1><button onClick={() => setBuka(true)}>Buka amplop</button></section>;
  return (
    <section>
      <h1>{isi.namaDia},</h1>
      {isi.surat.map((s) => <p key={s}>{s}</p>)}
      <p>{isi.namaKamu}</p>
      <h2>Kenapa kamu</h2>
      {isi.alasan.map((a) => <blockquote key={a}>{a}</blockquote>)}
      <form onSubmit={kirim}>
        <textarea aria-label="Balas suratku" placeholder="Balas suratku" rows={4} maxLength={500} required value={pesan} onChange={(e) => setPesan(e.target.value)} />
        <button>Kirim balasan</button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
