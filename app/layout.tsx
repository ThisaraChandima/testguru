import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Noto_Sans_Sinhala } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const notoSinhala = Noto_Sans_Sinhala({
  weight: ["300", "400", "700", "900"],
  subsets: ["sinhala"],
  variable: "--font-noto-sinhala",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Guide \u2014 Tuition Rating Sri Lanka",
  description:
    "Find and rate the best tutors across Sri Lanka. Verified tutors, real student reviews, all subjects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebas.variable} ${dmSans.variable} ${notoSinhala.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
