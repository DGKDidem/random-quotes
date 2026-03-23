<<<<<<< Updated upstream
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
=======
import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";
import { QuotesProvider } from "../context/QuotesContext";
>>>>>>> Stashed changes

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
<<<<<<< Updated upstream
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
=======
    <html lang="en" suppressHydrationWarning> 
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider>
          <QuotesProvider>
            {children}
          </QuotesProvider>
        </ThemeProvider>
>>>>>>> Stashed changes
      </body>
    </html>
  );
}