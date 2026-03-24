"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

import { quotes as initialQuotes, Quote } from "../quotes";


interface QuotesContextType {
  quotes: Quote[];
  currentQuoteIndex: number;
  handleLike: () => void;
  handleNextQuote: () => void;
}

const QuotesContext = createContext<QuotesContextType | undefined>(undefined);

export function QuotesProvider({ children }: { children: ReactNode }) {
  const [quotes, setQuotes] = useState<Quote[]>(initialQuotes);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  const handleLike = () => {
    const updatedQuotes = [...quotes];
    updatedQuotes[currentQuoteIndex].likeCount += 1;
    setQuotes(updatedQuotes);
  };

  const handleNextQuote = () => {
    setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
  };

  return (
    <QuotesContext.Provider value={{ quotes, currentQuoteIndex, handleLike, handleNextQuote }}>
      {children}
    </QuotesContext.Provider>
  );
}

export function useQuotes() {
  const context = useContext(QuotesContext);
  if (!context) {
    throw new Error("useQuotes must be used within a QuotesProvider");
  }
  return context;
}