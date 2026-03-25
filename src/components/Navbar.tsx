'use client';
import Link from 'next/link';
import { useUser } from '@auth0/nextjs-auth0/client';

export default function Navbar() {
  const { user } = useUser();

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            Random Quotes
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                {/* YENİ EKLEDİĞİMİZ LİNK BURASI */}
                <Link 
                  href="/create-quote" 
                  className="text-sm font-medium text-gray-600 hover:text-blue-600 dark:text-gray-300"
                >
                  + Create Quote
                </Link>

                <span className="text-sm text-gray-700 dark:text-gray-200">
                  {user.name}
                </span>
                <a
                  href="/api/auth/logout"
                  className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md transition-colors"
                >
                  Logout
                </a>
              </>
            ) : (
              <a
                href="/api/auth/login"
                className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
              >
                Login
              </a>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}