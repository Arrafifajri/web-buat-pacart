import { db } from "../../lib/db";
import Tulis from "./Tulis";

export const dynamic = "force-dynamic";

export default async function Catatan() {
  let data: Record<string, any>[] = [];
  let gagal = false;
  try {
    const sql = await db();
    if (sql) data = (await sql`SELECT id, judul, isi, dibuat FROM catatan ORDER BY dibuat DESC LIMIT 50`) as Record<string, any>[];
    else gagal = true;
  } catch {
    gagal = true;
  }
  return (
    <section>
      <h1>Catatan harian</h1>
      {gagal && <p>Catatan belum bisa dimuat. Coba muat ulang halaman.</p>}
      {!gagal && data.length === 0 && <p>Belum ada catatan. Tulis yang pertama di bawah.</p>}
      {data.map((c) => (
        <article className="catat" key={c.id}>
          <time>{new Date(c.dibuat).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "long" })}</time>
          <h2>{c.judul}</h2>
          <p>{c.isi}</p>
        </article>
      ))}
      <Tulis />
    </section>
  );
}
