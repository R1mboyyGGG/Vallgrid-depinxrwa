import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import { NodeProvider } from "./contexts/NodeContext";
import { Providers } from "./provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PublicAsset - Blockchain RWA Platform",
  description: "Tokenize and trade real world assets on blockchain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <NodeProvider>
            <Navbar />
            {children}
          </NodeProvider>
        </Providers>
      </body>
    </html>
  );
}