import { neon } from "@neondatabase/serverless";

// Tabel "balasan" sudah dibuat di Neon
export async function db() {
  if (!process.env.DATABASE_URL) return null;
  return neon(process.env.DATABASE_URL);
}
