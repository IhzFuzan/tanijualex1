import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaniJual — Segar Langsung dari Petani",
  description: "Platform jual-beli produk pertanian segar langsung dari petani ke pembeli.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#1a7a4a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ background: '#faf8f3', margin: 0, padding: 0 }}>
        <div style={{ maxWidth: '430px', minHeight: '100svh', margin: '0 auto', background: '#faf8f3', position: 'relative', boxShadow: '0 0 60px rgba(0,0,0,0.08)' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
