import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../../components/theme-provider";
import { Toaster } from "../../components/ui/toaster"; // For toast messages

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LiveEvents",
  description: "Discover and register for exciting events!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
html {
font-family: ${inter.style.fontFamily};
--font-sans: ${inter.variable};
}
      `}</style>
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster /> {/* Add Toaster component here */}
        </ThemeProvider>
      </body>
    </html>
  );
}
