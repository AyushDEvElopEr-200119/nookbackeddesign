import type { Metadata } from "next";
// Fonts are bundled from npm (no download from Google at build time, which can fail on CI/Vercel).
import "@fontsource/nunito/latin-400.css";
import "@fontsource/nunito/latin-500.css";
import "@fontsource/nunito/latin-600.css";
import "@fontsource/nunito/latin-700.css";
import "@fontsource/nunito/latin-800.css";
import "@fontsource/tajawal/arabic-500.css";
import "@fontsource/tajawal/arabic-700.css";
import "./globals.css";
import PrefetchRoutes from "@/components/PrefetchRoutes";

export const metadata: Metadata = {
  title: "Nook · Partner Hub",
  description: "List and manage your property with Nook",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <PrefetchRoutes />
      </body>
    </html>
  );
}
