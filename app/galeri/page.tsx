import Galeri from "../Galeri";
import { daftarFoto } from "../../lib/foto";

export default function Halaman() {
  return <Galeri foto={daftarFoto()} />;
}
