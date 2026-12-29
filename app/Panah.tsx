"use client";
import { useState } from "react";

export default function Panah() {
  const [kena, setKena] = useState(0);
  return (
    <button className="sasaran" onClick={() => setKena(kena + 1)} aria-label="Tembak hatiku">
      <span key={kena} className={kena ? "kena" : ""}><b>♥</b><i>➵</i></span>
      <small>{kena ? `Kena ${kena} kali` : "Ketuk untuk menembak hatiku"}</small>
    </button>
  );
}
