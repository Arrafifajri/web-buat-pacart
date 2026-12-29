import { db } from "../../../lib/db";

export async function POST(req: Request) {
  try {
    const d = await req.json();
    if (!process.env.KATA_SANDI || d.sandi !== process.env.KATA_SANDI)
      return Response.json({ error: "Kata sandi salah atau belum diatur." }, { status: 401 });
    const judul = String(d.judul || "").trim().slice(0, 100);
    const isi = String(d.isi || "").trim().slice(0, 3000);
    if (!judul || !isi) return Response.json({ error: "Judul dan isi harus diisi." }, { status: 400 });
    const sql = await db();
    if (!sql) return Response.json({ error: "Database belum disambungkan." }, { status: 503 });
    await sql`INSERT INTO catatan (judul, isi) VALUES (${judul}, ${isi})`;
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Catatan belum tersimpan. Coba lagi." }, { status: 500 });
  }
}
