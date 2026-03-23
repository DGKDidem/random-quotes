"use client";

import { useState } from "react";
import { quotes as initialQuotes } from "../quotes";
import QuoteCard from "../components/QuoteCard";
import Link from "next/link";

export default function Home() {
<<<<<<< Updated upstream
  const [quotes, setQuotes] = useState(initialQuotes);

  const handleLike = (index: number) => {
    const updatedQuotes = [...quotes];
    updatedQuotes[index].likeCount += 1;
    setQuotes(updatedQuotes);
  };
=======
  const { quotes, currentQuoteIndex, handleLike, handleNextQuote } = useQuotes();
  const { theme, toggleTheme } = useTheme();
>>>>>>> Stashed changes

  if (!quotes || quotes.length === 0) {
    return <div className="min-h-screen flex items-center justify-center dark:bg-slate-900 dark:text-white">Loading...</div>;
  }

  return (
<<<<<<< Updated upstream
    <div>
      {quotes.map((q, index) => (
        <QuoteCard
          key={index}
          quoteData={q}
          onLike={() => handleLike(index)}
        />
      ))}
    </div>
=======
    <main className="min-h-screen bg-gray-50 dark:bg-slate-900 transition-colors duration-500 flex flex-col items-center p-4 sm:p-8">
      {/* Üst Menü: Tema ve Login Linki */}
      <header className="w-full max-w-2xl flex justify-between items-center mb-12">
        <Link 
          href="/login" 
          className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
        >
          Go to Login Page →
        </Link>
        <button
          onClick={toggleTheme}
          className="px-5 py-2.5 rounded-full bg-white dark:bg-slate-800 shadow-md border border-gray-200 dark:border-slate-700 text-gray-800 dark:text-gray-200 hover:scale-105 transition-all text-sm font-medium"
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </header>

      {/* Alıntı Kartı Bölümü */}
      <div className="w-full max-w-xl space-y-8 flex flex-col items-center">
        <QuoteCard 
          quoteData={quotes[currentQuoteIndex]} 
          onLike={handleLike} 
        />
        
        <button 
          onClick={handleNextQuote} 
          className="w-full max-w-md py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all"
        >
          Next Quote ✨
        </button>
      </div>
    </main>
>>>>>>> Stashed changes
  );
}