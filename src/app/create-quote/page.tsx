'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, withPageAuthRequired } from '@auth0/nextjs-auth0/client';

function CreateQuotePage() {
  const { user, isLoading } = useUser();
  const router = useRouter();
  
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState('');

  if (isLoading) return <div className="text-center py-10">Loading...</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim() || !author.trim()) {
      setError('Please fill in both the quote and the author!');
      return;
    }

    setError('');
    
    console.log('New Quote Data:', { 
      text, 
      author, 
      userId: user?.sub, 
      userName: user?.name 
    });
    
    alert(`Success! Quote created by ${user?.name}`);
    router.push('/');
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Create a New Quote</h1>
      
      <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm font-medium">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Quote Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-3 border rounded-lg dark:bg-gray-900 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-800 dark:text-white"
            placeholder="Type the inspiring quote here..."
            rows={4}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">Author Name</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full p-3 border rounded-lg dark:bg-gray-900 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-gray-800 dark:text-white"
            placeholder="Who is the author?"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg shadow-md transition-all active:transform active:scale-[0.98]"
        >
          Save Quote
        </button>
      </form>
    </div>
  );
}

export default withPageAuthRequired(CreateQuotePage);