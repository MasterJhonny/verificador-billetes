import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Verificador de Billetes — Bolivia",
  description: "Verificador de series de billetes del Banco Central de Bolivia",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[#0d0f0e] text-[#e8ede9] antialiased">
        {children}
      </body>
    </html>
  );
}
