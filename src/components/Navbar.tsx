'use client';

import { useUser } from '@auth0/nextjs-auth0/client';

export default function Navbar() {
  const { user, isLoading } = useUser();

  return (
    <nav className="flex justify-between items-center p-5 bg-white shadow-sm border-b dark:bg-gray-900 dark:border-gray-800 transition-colors">
      <h1 className="text-xl font-bold tracking-tight">Random Quotes</h1>
      
      <div className="flex items-center gap-4">
        {isLoading ? (
          <span className="text-gray-400 text-sm italic">Yükleniyor...</span>
        ) : user ? (
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-sm font-medium">
              Hoş geldin, {user.name}
            </span>
            {user.picture && (
              <img src={user.picture} alt="profil" className="w-8 h-8 rounded-full border shadow-sm" />
            )}
            <a 
              href="/api/auth/logout" 
              className="px-4 py-2 text-sm font-semibold text-white bg-red-500 hover:bg-red-600 rounded-md transition-all shadow-md active:scale-95"
            >
              Çıkış
            </a>
          </div>
        ) : (
          <a 
            href="/api/auth/login" 
            className="px-6 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-all shadow-md active:scale-95"
          >
            Giriş Yap
          </a>
        )}
      </div>
    </nav>
  );
}