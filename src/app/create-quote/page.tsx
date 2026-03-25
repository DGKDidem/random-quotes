"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateQuote() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Kontrol: Boş alanlar
    if (!quote.trim() || !author.trim()) {
      setError("All fields are required! Please fill them in.");
      return;
    }

    // 2. Kontrol: Minimum karakter sayısı (Şov kısmı)
    if (quote.length < 10) {
      setError("The quote is too short! It must be at least 10 characters.");
      return;
    }

    if (author.length < 3) {
      setError("Author name must be at least 3 characters.");
      return;
    }

    // Her şey yolundaysa
    setError("");
    alert("Success! Your quote has been validated.");
    router.push("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-xl border border-gray-200">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Create a New Quote</h1>
      
      {/* Hata Mesajı Bölümü */}
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 mb-4 text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Quote Content</label>
          <textarea
            className="w-full border p-3 rounded bg-white text-black border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            style={{ color: 'black', backgroundColor: 'white' }}
            placeholder="Enter the quote here..."
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
          />
        </div>
        
        <div>
          <label className="block mb-1 font-semibold text-gray-700">Author Name</label>
          <input
            type="text"
            className="w-full border p-3 rounded bg-white text-black border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
            style={{ color: 'black', backgroundColor: 'white' }}
            placeholder="Who said this?"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md font-bold hover:bg-blue-700 transition-all shadow-md active:transform active:scale-95"
        >
          Save Quote
        </button>
      </form>
    </div>
  );
}