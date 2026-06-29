import type { Metadata } from "next";
import { PrimeReactProvider } from "primereact/api";
import { Roboto } from "next/font/google";
import { GlobalProvider } from "@/context/GlobalProvider";
import "./globals.css";
import "primeicons/primeicons.css";
import "primereact/resources/themes/saga-blue/theme.css";
import { FiltersProvider } from "@/context/GlobalFilters";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Promass",
  description: "Prueba Técnica Promass",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${roboto.variable} h-full antialiased`}>
      <PrimeReactProvider>
        <GlobalProvider>
          <FiltersProvider>
            <body className="min-h-full flex flex-col">{children}</body>
          </FiltersProvider>
        </GlobalProvider>
      </PrimeReactProvider>
    </html>
  );
}
