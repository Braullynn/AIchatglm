import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anime Chat IA - Converse com Personagens de Anime",
  description: "Chat interativo com personagens femininas de anime usando inteligência artificial. Experimente conversas únicas e cativantes!",
  keywords: ["anime", "chat", "IA", "personagens", "conversa", "inteligência artificial"],
  authors: [{ name: "Anime Chat IA Team" }],
  openGraph: {
    title: "Anime Chat IA",
    description: "Converse com personagens femininas de anime usando IA",
    url: "https://chat.z.ai",
    siteName: "Anime Chat IA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anime Chat IA",
    description: "Converse com personagens femininas de anime usando IA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
