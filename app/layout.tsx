import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "UNIBOX - AI-Powered WhatsApp Marketing",
  description:
    "Your Gateway to AI-Powered WhatsApp Marketing. Lead Management, Integrations, Calling, Auto Dialer, Drip Marketing, Custom Reports.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased font-[var(--font-poppins)]`}>
        {children}
      </body>
    </html>
  );
}
