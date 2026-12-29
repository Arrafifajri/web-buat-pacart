import { db } from "../../../lib/db";

export async function POST(req: Request) {
  try {
    const { pesan } = await req.json();
    const teks = String(pesan || "").trim().slice(0, 500);
    if (!teks) return Response.json({ error: "Tulis pesanmu dulu." }, { status: 400 });
    const sql = await db();
    if (!sql) return Response.json({ error: "Database belum disambungkan." }, { status: 503 });
    await sql`INSERT INTO balasan (pesan) VALUES (${teks})`;
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Pesan belum terkirim. Coba lagi." }, { status: 500 });
  }
}
