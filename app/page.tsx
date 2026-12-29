import Link from "next/link";
import { isi, pesanUntuk } from "../lib/isi";
import Panah from "./Panah";

export const dynamic = "force-dynamic";

export default function Beranda() {
  const p = pesanUntuk();
  return (
    <>
      <header className="hero">
        <h1>Cerita kita,<br />untuk {isi.namaDia}</h1>
        <Panah />
      </header>
      <section>
        <h2>Pesan {p.tanggal}</h2>
        <blockquote>{p.teks}</blockquote>
        <div className="kartu">
          <Link href="/dokumenter">Tonton perjalanan kita</Link>
          <Link href="/catatan">Baca catatan harian</Link>
          <Link href="/surat">Buka suratku</Link>
        </div>
      </section>
    </>
  );
}
