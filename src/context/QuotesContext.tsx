"use client";
import React, { createContext, useContext, useState } from "react";

const QuotesContext = createContext<any>(undefined);

export const QuotesProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [quotes, setQuotes] = useState([
    { id: 1, text: "The only way to do great work is to love what you do.", author: "Steve Jobs", likes: 0 },
    { id: 2, text: "Stay hungry, stay foolish.", author: "Steve Jobs", likes: 0 },
    { id: 3, text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde", likes: 0 },
    { id: 4, text: "Life is what happens when you're busy making other plans.", author: "John Lennon", likes: 0 }
  ]);

  const handleNextQuote = () => {
    setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  const handleLike = (id: number) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === id ? { ...q, likes: q.likes + 1 } : q))
    );
  };

  return (
    <QuotesContext.Provider value={{ quotes, currentQuoteIndex, handleLike, handleNextQuote }}>
      {children}
    </QuotesContext.Provider>
  );
};

export const useQuotes = () => {
  const context = useContext(QuotesContext);
  if (!context) throw new Error("useQuotes must be used within QuotesProvider");
  return context;
};