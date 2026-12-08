import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "@/shared/globals.css";
import Wrapper from "@/components/wrapper/wrapper";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Vaybik — PlayStation & Board Game Lounge",
  description:
    "Vaybik in Baku: two PlayStation rooms, one VIP and one standard, plus many interesting games for friends.",
  keywords: [
    "Vaybik",
    "anti-cafe",
    "gaming lounge",
    "PlayStation cafe",
    "board games",
    "social club",
  ],
  openGraph: {
    title: "Vaybik — PlayStation & Board Game Lounge",
    description:
      "Relax with friends in a VIP or standard PlayStation room and enjoy many interesting games.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body
        className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} bg-[#FAF7F2] text-[#231A13] antialiased`}
      >
        <Wrapper>{children}</Wrapper>
      </body>
    </html>
  );
}
