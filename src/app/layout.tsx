import Navbar from '../components/Navbar';
import { UserProvider } from '@auth0/nextjs-auth0/client';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
return (
  <html lang="en">
    <UserProvider>
      <body className="bg-gray-50 dark:bg-gray-900">
        <Navbar /> {/* Navbar BURADA OLMALI */}
        <main className="container mx-auto px-4">{children}</main>
      </body>
    </UserProvider>
  </html>
);
}