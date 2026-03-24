"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">
          {isLogin ? "Welcome Back" : "Join Us"}
        </h2>
        <form className="space-y-4">
          <input type="email" placeholder="Email" className="w-full p-4 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
          <input type="password" placeholder="Password" className="w-full p-4 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
          <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30">
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>
        <button onClick={() => setIsLogin(!isLogin)} className="w-full mt-6 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">
          {isLogin ? "Need an account? Sign Up" : "Already have an account? Sign In"}
        </button>
        <Link href="/" className="block text-center mt-4 text-gray-400 text-xs hover:underline">← Back to Quotes</Link>
      </div>
    </div>
  );
}