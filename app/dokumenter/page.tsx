import { cerita } from "../../lib/isi";
import { daftarFoto } from "../../lib/foto";

export default function Dokumenter() {
  const foto = daftarFoto();
  return (
    <section>
      <h1>Film tentang kita</h1>
      {cerita.map((c, i) => (
        <article className="babak" key={c.kapan}>
          <div className="layar">{foto[i] ? <img src={foto[i].src} alt={foto[i].judul} /> : "♥"}</div>
          <h2>Babak {i + 1}: {c.kapan}</h2>
          <p>{c.isi}</p>
        </article>
      ))}
    </section>
  );
}
