import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { ContentKey } from "@/components/layout/ContentKey";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Cloud Solutions | Exercício 01 - Cenários de Nuvem",
  description: "Apresentação das soluções de computação em nuvem para Moda Verde, Startup E-commerce e Consultoria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
          <Sidebar />
          <main className="flex flex-1 flex-col overflow-auto">
            <Header />
            <ContentKey>
              <div className="flex-1 p-6">{children}</div>
            </ContentKey>
          </main>
        </div>
      </body>
    </html>
  );
}
