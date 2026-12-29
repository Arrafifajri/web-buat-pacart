"use client";
import { useEffect, useRef, useState } from "react";
import { isi, cerita } from "../lib/isi";
import Galeri, { type Foto } from "./Galeri";

// Melodi kotak musik orisinal, dipakai jika public/lagu.mp3 belum ada
const nada = [523, 659, 784, 880, 784, 659, 698, 587, 523, 659, 587, 494];

export default function Surat({ foto }: { foto: Foto[] }) {
  const [buka, setBuka] = useState(false);
  const [main, setMain] = useState(false);
  const [pesan, setPesan] = useState("");
  const [status, setStatus] = useState("");
  const audio = useRef<HTMLAudioElement>(null);
  const kotak = useRef<{ ctx: AudioContext; timer: ReturnType<typeof setInterval> } | null>(null);

  function stop() {
    audio.current?.pause();
    clearInterval(kotak.current?.timer);
    kotak.current?.ctx.close();
    kotak.current = null;
    setMain(false);
  }

  function melodi() {
    if (kotak.current) return;
    const ctx = new AudioContext();
    let i = 0;
    const timer = setInterval(() => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = nada[i++ % nada.length];
      g.gain.setValueAtTime(0.12, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 1.2);
    }, 450);
    kotak.current = { ctx, timer };
  }

  function putar() {
    setMain(true);
    audio.current?.play().catch(melodi);
  }

  useEffect(() => () => clearInterval(kotak.current?.timer), []);

  function tembak() {
    putar();
    setBuka(true);
  }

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

  return (
    <main>
      <audio ref={audio} src="/lagu.mp3" loop />
      <section className={buka ? "hero kena" : "hero"}>
        <h1>Love shot<br />untuk {isi.namaDia}</h1>
        <div className="sasaran" aria-hidden="true">
          <span className="hati">♥</span>
          <span className="panah">➵</span>
        </div>
        {!buka && <button onClick={tembak}>Tembak hatiku</button>}
        {buka && <p>Kena. Geser ke bawah, ada surat untukmu.</p>}
      </section>

      {buka && (
        <>
          <button className="musik" onClick={main ? stop : putar}>{main ? "Matikan lagu" : "Putar lagu"}</button>
          <article>
            <h2>{isi.namaDia},</h2>
            {isi.surat.map((s) => <p key={s}>{s}</p>)}
            <p className="ttd">{isi.namaKamu}</p>
          </article>
          <section className="cerita">
            <h2>Cerita kita</h2>
            <ol>{cerita.map((c) => <li key={c.kapan}><h3>{c.kapan}</h3><p>{c.isi}</p></li>)}</ol>
          </section>
          <Galeri foto={foto} />
          <section className="alasan">
            <h2>Kenapa kamu</h2>
            {isi.alasan.map((a) => <p key={a}>{a}</p>)}
          </section>
          <form onSubmit={kirim}>
            <label htmlFor="balas">Balas suratku</label>
            <textarea id="balas" rows={4} maxLength={500} required value={pesan} onChange={(e) => setPesan(e.target.value)} />
            <button>Kirim balasan</button>
            <p role="status">{status}</p>
          </form>
        </>
      )}
    </main>
  );
}
