"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateQuote() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Lesson 35'te sadece yönlendirme bırakıyoruz
    router.push("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4">Create a New Quote</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Quote</label>
          <textarea
            className="w-full border p-2 rounded text-black"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
          />
        </div>
        <div>
          <label className="block mb-1">Author</label>
          <input
            type="text"
            className="w-full border p-2 rounded text-black"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Save Quote
        </button>
      </form>
    </div>
  );
}