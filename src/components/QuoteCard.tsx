import { Quote } from "../quotes";

interface QuoteCardProps {
  quoteData: Quote;
  onLike: () => void;
}

export default function QuoteCard({ quoteData, onLike }: QuoteCardProps) {
  return (
    <div className="w-full max-w-md p-8 rounded-3xl bg-white dark:bg-slate-800 shadow-2xl border border-gray-100 dark:border-slate-700 transition-all transform hover:scale-[1.01]">
      <div className="relative">
        {/* Tırnak İşareti Süslemesi */}
        <span className="absolute -top-4 -left-2 text-6xl text-blue-500/20 font-serif">“</span>
        
        <p className="text-2xl font-medium text-gray-800 dark:text-gray-100 leading-relaxed mb-6 italic">
          {quoteData.quote}
        </p>
        
        <div className="flex justify-between items-center pt-6 border-t border-gray-100 dark:border-slate-700">
          <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide uppercase">
            — {quoteData.author}
          </span>
          
          <button 
            onClick={onLike}
            className="group flex items-center space-x-2 bg-pink-50 dark:bg-pink-900/20 px-4 py-2 rounded-full hover:bg-pink-100 dark:hover:bg-pink-900/40 transition-colors"
          >
            <span className="text-pink-500 group-hover:scale-125 transition-transform">❤️</span>
            <span className="font-bold text-pink-600 dark:text-pink-400">
              {quoteData.likeCount}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}