import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: "WebFastAgency - Web Agency e Social Media Marketing a Milano",
  description:
    "Web Agency e Social Media Marketing Agency a Milano. Realizziamo siti web professionali, e-commerce, campagne pubblicitarie e strategie social che aumentano visibilità, lead e vendite.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`bg-background ${interTight.variable}`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
