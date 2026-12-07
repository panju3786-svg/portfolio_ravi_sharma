import type { Metadata } from "next";
import { Noto_Sans_Tamil, Noto_Serif_Tamil } from "next/font/google";
import "./globals.css";

const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-noto-sans-tamil",
  subsets: ["tamil", "latin"],
  display: "swap",
});

const notoSerifTamil = Noto_Serif_Tamil({
  variable: "--font-noto-serif-tamil",
  subsets: ["tamil", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ரவி சர்மா சிவாச்சாரியார் | Sri Nagarathar Sivan Temple, Karaikudi",
  description:
    "Bilingual portfolio of Ravi Sharma, Sivachariyar at Sri Nagarathar Sivan Temple in Karaikudi, Tamil Nadu.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ta"
      className={`${notoSansTamil.variable} ${notoSerifTamil.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text">
        {children}
      </body>
    </html>
  );
}
