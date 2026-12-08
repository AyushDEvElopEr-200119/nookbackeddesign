import type { Metadata } from "next";
import { Nunito, Tajawal } from "next/font/google";
import "./globals.css";
import PrefetchRoutes from "@/components/PrefetchRoutes";

const nunito = Nunito({ subsets: ["latin"], variable: "--font-ui", weight: ["400", "500", "600", "700", "800"] });
const tajawal = Tajawal({ subsets: ["arabic"], variable: "--font-ar", weight: ["500", "700"] });

export const metadata: Metadata = {
  title: "Nook · Partner Hub",
  description: "List and manage your property with Nook",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${tajawal.variable}`}>
      <body>
        {children}
        <PrefetchRoutes />
      </body>
    </html>
  );
}
