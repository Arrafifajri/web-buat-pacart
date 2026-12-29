// UBAH SEMUA TULISAN DI SINI
export const isi = {
  namaDia: "Sayang",
  namaKamu: "Pacarmu",
  surat: [
    "Aku tidak pandai merangkai kata, tapi untukmu aku mau mencoba.",
    "Sejak ada kamu, hari yang biasa terasa punya alasan untuk ditunggu.",
    "Terima kasih sudah sabar, sudah mendengarkan, dan sudah memilih tetap di sini."
  ],
  alasan: [
    "Caramu tertawa sampai lupa jaga image.",
    "Kamu ingat hal kecil yang aku sendiri lupa.",
    "Di dekatmu, aku boleh jadi diri sendiri."
  ]
};

// Ganti dengan momen kalian yang sebenarnya
export const cerita = [
  { kapan: "Awal kenal", isi: "Tulis bagaimana kalian pertama kali bertemu." },
  { kapan: "Jadian", isi: "Tulis hari kalian resmi bersama." },
  { kapan: "Hari ini", isi: "Aku masih memilih kamu." }
];

// Muncul bergiliran, satu per hari. Tambah sebanyak yang kamu mau.
export const pesanHarian = [
  "Jangan lupa makan. Aku mau kamu sehat.",
  "Hari ini kamu tidak harus sempurna. Cukup jadi kamu.",
  "Ada yang bangga sama kamu, dan itu aku.",
  "Kalau capek, istirahat. Ceritakan nanti ke aku.",
  "Senyummu masih jadi hal favoritku.",
  "Terima kasih sudah ada.",
  "Semoga harimu selembut caramu memperlakukanku."
];

export function pesanUntuk(mundur = 0) {
  const t = new Date(Date.now() - mundur * 864e5);
  const hari = Math.floor((t.getTime() + 7 * 36e5) / 864e5); // WIB
  return {
    tanggal: t.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", weekday: "long", day: "numeric", month: "long" }),
    teks: pesanHarian[hari % pesanHarian.length]
  };
}
