"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const menu = [["/", "Beranda"], ["/dokumenter", "Dokumenter"], ["/pesan", "Pesan harian"], ["/catatan", "Catatan"], ["/galeri", "Galeri"], ["/surat", "Surat"]];

export default function Nav() {
  const aktif = usePathname();
  const audio = useRef<HTMLAudioElement>(null);
  const [main, setMain] = useState(false);
  function lagu() {
    if (main) audio.current?.pause();
    else audio.current?.play().catch(() => setMain(false));
    setMain(!main);
  }
  return (
    <>
      <nav>
        {menu.map(([href, nama]) => <Link key={href} href={href} aria-current={aktif === href ? "page" : undefined}>{nama}</Link>)}
      </nav>
      <audio ref={audio} src="/lagu.mp3" loop />
      <button className="musik" onClick={lagu}>{main ? "Matikan lagu" : "Putar lagu"}</button>
    </>
  );
}
