import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StarsCanvas from "@/components/main/StarBackground";
import Navbar from "@/components/main/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kaushik Anand | Software Engineer & ML Portfolio",
  description:
    "Portfolio of Kaushik Anand — software developer experienced in Java, JavaScript, C++, Python, React, Angular, Next.js, and Machine Learning.",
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