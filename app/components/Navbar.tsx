'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
            <span className="font-bold text-xl">JJ</span>
          </div>
          <div>
            <div className="font-semibold text-2xl tracking-tight">JoyJet</div>
            <div className="text-[10px] text-slate-400 -mt-1">SOCIAL MEDIA GROWTH MACHINE</div>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm">
          <Link href="#features" className="hover:text-blue-400 transition">Features</Link>
          <Link href="#how" className="hover:text-blue-400 transition">How it Works</Link>
          <Link href="/pricing" className="hover:text-blue-400 transition">Pricing</Link>
          <Link href="/dashboard" className="hover:text-blue-400 transition">Dashboard</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition">
            Open Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}