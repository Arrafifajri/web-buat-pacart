import fs from "node:fs";
import path from "node:path";
import Surat from "./Surat";

// Membaca semua foto di public/foto saat build
export default function Page() {
  const dir = path.join(process.cwd(), "public", "foto");
  const foto = (fs.existsSync(dir) ? fs.readdirSync(dir) : [])
    .filter((f) => /\.(jpe?g|png|webp|gif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "id", { numeric: true }))
    .map((f) => ({
      src: `/foto/${encodeURIComponent(f)}`,
      judul: f.replace(/\.\w+$/, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ")
    }));
  return <Surat foto={foto} />;
}
