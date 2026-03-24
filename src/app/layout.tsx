import "./globals.css";
import { ThemeProvider } from "../context/ThemeContext";
import { QuotesProvider } from "../context/QuotesContext";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider>
          <QuotesProvider>
            {children}
          </QuotesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}