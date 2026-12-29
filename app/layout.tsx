import "./globals.css";
import Nav from "./Nav";
export const metadata = { title: "Untukmu", robots: { index: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Italiana&family=Figtree:wght@400;600&display=swap" />
      </head>
      <body><Nav /><main>{children}</main></body>
    </html>
  );
}
