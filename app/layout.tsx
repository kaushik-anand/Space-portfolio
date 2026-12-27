import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StarsCanvas from "@/components/main/StarBackground";
import Navbar from "@/components/main/Navbar";

const inter = Inter({ subsets: ["latin"] });

const siteTitle = "Kaushik Anand | Building Havvok";
const siteDescription =
  "Kaushik Anand is building Havvok, a D2C streetwear brand from Pune, India. He works across e-commerce, performance marketing, technology and operations.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-[#030014] overflow-y-scroll overflow-x-hidden text-white`}
      >
        <StarsCanvas />
        <Navbar />
        {children}
      </body>
    </html>
  );
}