"use client";
import { useState } from "react";

export type Foto = { src: string; judul: string };

export default function Galeri({ foto }: { foto: Foto[] }) {
  const [pilih, setPilih] = useState<Foto | null>(null);
  return (
    <section className="galeri">
      <h2>Kenangan kita</h2>
      <div className="polaroid">
        {foto.map((f) => (
          <button key={f.src} onClick={() => setPilih(f)}>
            <img src={f.src} alt={f.judul} loading="lazy" />
            <span>{f.judul}</span>
          </button>
        ))}
        {foto.length === 0 && [1, 2, 3, 4, 5, 6].map((n) => (
          <figure key={n}><div>♥</div><figcaption>Foto kenangan {n}</figcaption></figure>
        ))}
      </div>
      {pilih && (
        <button className="besar" onClick={() => setPilih(null)} aria-label="Tutup foto">
          <img src={pilih.src} alt={pilih.judul} />
          <span>{pilih.judul} (ketuk untuk tutup)</span>
        </button>
      )}
    </section>
  );
}
