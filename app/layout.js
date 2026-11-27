import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/context/LangProvider";

const display = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Guru Analysis Pro",
  description: "Daily football predictions. Join VIP and get every pick the moment it goes live.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08120c",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}