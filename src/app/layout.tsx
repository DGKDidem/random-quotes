import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";
import { QuotesProvider } from "../context/QuotesContext";
import { UserProvider } from '@auth0/nextjs-auth0/client';
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Random Quotes App",
  description: "Generate and save your favorite quotes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <UserProvider>
          <ThemeProvider>
            <QuotesProvider>
              <Navbar />
              <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
              </main>
            </QuotesProvider>
          </ThemeProvider>
        </UserProvider>
      </body>
    </html>
  );
}