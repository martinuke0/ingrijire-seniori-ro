import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Îngrijire Seniori RO | Găsește îngrijitori verificați",
  description: "Platformă simplă pentru conectarea familiilor cu îngrijitori de încredere pentru seniori în România. Cerere mare, ofertă mică.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}