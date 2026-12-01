'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Lock, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Booking', href: '/booking' },
    { label: 'Sale', href: '/sale' },
    { label: 'Rent', href: '/rent' },
    { label: 'Shops', href: '/shops' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="group inline-flex flex-col select-none py-1">
            <div className="flex items-baseline tracking-tight">
              <span className="font-serif text-3xl sm:text-4xl font-extrabold text-[#B5121B] transform scale-y-125 inline-block mr-[2px]">
                E
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111111]">
                maar
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-extrabold text-[#B5121B] transform scale-y-125 inline-block mr-[2px]">
                K
              </span>
              <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#111111] ml-[2px]">
                arachi
              </span>
            </div>
            <span className="h-[2.5px] w-0 bg-[#B5121B] rounded-full mt-1 transition-all duration-300 ease-out group-hover:w-full" />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="group relative py-2 text-xs font-black uppercase tracking-wider text-[#111111] hover:text-[#B5121B] transition-colors"
              >
                {item.label}
                <span className="absolute left-0 bottom-0 h-[2.5px] w-0 bg-[#B5121B] rounded-full transition-all duration-300 ease-out group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden sm:flex items-center">
            <Link
              href="/admin"
              className="bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black px-6 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 flex items-center gap-2"
            >
              <Lock className="w-3.5 h-3.5 text-white" /> Login
            </Link>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#111111] hover:text-[#B5121B] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-5 py-4 space-y-3 shadow-lg">
          {navLinks.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-xs font-black uppercase tracking-wider text-[#111111] border-b border-slate-100 hover:text-[#B5121B] transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black py-2.5 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 mt-3 shadow-md"
          >
            <Lock className="w-3.5 h-3.5 text-white" /> Admin / Agent Portal
          </Link>
        </div>
      )}
    </header>
  );
}