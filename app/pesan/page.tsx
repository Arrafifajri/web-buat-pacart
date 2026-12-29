import { pesanUntuk } from "../../lib/isi";

export const dynamic = "force-dynamic";

export default function Pesan() {
  return (
    <section>
      <h1>Pesan harian</h1>
      {[0, 1, 2, 3, 4, 5, 6].map((n) => {
        const p = pesanUntuk(n);
        return (
          <details key={n} open={n === 0}>
            <summary>{p.tanggal}</summary>
            <p>{p.teks}</p>
          </details>
        );
      })}
    </section>
  );
}
