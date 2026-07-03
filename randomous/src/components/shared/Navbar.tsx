"use client"
import Link from 'next/link';
import { Search } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-tighter hover:opacity-70 transition-all">
          RANDOMOUS
        </Link>
        
        <div className="flex items-center space-x-8 text-sm font-medium">
          <Link href="/topics" className="text-surface-300 hover:text-white transition-colors">Topics</Link>
          <Link href="/about" className="text-surface-300 hover:text-white transition-colors">About</Link>
          <button className="text-surface-300 hover:text-white transition-colors">
            <Search size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}