"use client";
import React from "react";

export default function QuoteCard({ quoteData, onLike }: any) {
  if (!quoteData) return null;

  return (
    <div className="w-full bg-white dark:bg-slate-800 p-8 sm:p-12 rounded-[2rem] shadow-2xl border border-gray-100 dark:border-slate-700 transition-all duration-300">
      <p className="text-2xl sm:text-3xl font-serif italic text-gray-800 dark:text-slate-100 mb-6 leading-relaxed">
        "{quoteData.text}"
      </p>
      <div className="flex flex-col gap-4 border-t border-gray-100 dark:border-slate-700 pt-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 dark:text-slate-400 font-medium">— {quoteData.author}</span>
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-1 rounded-full">
              {quoteData.likes} Likes
            </span>
            <button
              onClick={() => onLike(quoteData.id)}
              className="p-3 rounded-full hover:bg-red-100 dark:hover:bg-red-900/40 transition-transform active:scale-125"
            >
              ❤️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}