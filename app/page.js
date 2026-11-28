'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ExploreTabs from '@/components/ExploreTabs';
import { Home, Key, Building2, ArrowRight } from 'lucide-react';

export default function HomePage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/properties');
      const data = await res.json();
      if (data.success) {
        setProperties(data.properties || []);
      }
    } catch (e) {
      console.error('Failed to load listings:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleSearch = () => {
    const el = document.getElementById('explore-properties');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTabSelect = () => {
    const el = document.getElementById('explore-properties');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const categoryCards = [
    {
      key: 'SALE',
      href: '/sale',
      mobileTitle: 'FOR SALE',
      desktopTitle: 'PROPERTIES FOR SALE',
      subtitle: 'Luxury seafront apartments, penthouses & villas',
      icon: Home,
      count: properties.filter((p) => p.purpose === 'SALE').length,
    },
    {
      key: 'RENT',
      href: '/rent',
      mobileTitle: 'FOR RENT',
      desktopTitle: 'PROPERTIES FOR RENT',
      subtitle: 'Verified beachfront residential & corporate rentals',
      icon: Key,
      count: properties.filter((p) => p.purpose === 'RENT').length,
    },
    {
      key: 'BOOKING',
      href: '/booking',
      mobileTitle: 'BOOKING',
      desktopTitle: 'NEW PROJECTS & BOOKING',
      subtitle: 'Pre-launch towers & flexible installment plans',
      icon: Building2,
      count: properties.filter((p) => p.purpose === 'BOOKING').length,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111] font-sans selection:bg-[#B5121B] selection:text-white">
      <Navbar />

      <div className="relative z-30 overflow-visible">
        <HeroSection onSearch={handleSearch} />
      </div>

      <div className="relative z-10">
        <ExploreTabs onSelectCategory={handleTabSelect} />
      </div>

      {/* Explore Properties Section */}
      <section
        id="explore-properties"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 w-full flex-1"
      >
        <div className="mb-6 sm:mb-8">
          <span className="inline-block text-[11px] font-black uppercase tracking-widest text-white bg-[#B5121B] px-3 py-1 rounded-full mb-2">
            Direct Inventory
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#111111]">
            Explore Properties
          </h2>
          <p className="text-xs sm:text-sm text-[#444444] font-semibold mt-1">
            Select a category below to browse all verified listings on EmaarKarachi.pk
          </p>
        </div>

        <div className="space-y-4">
          {categoryCards.map((cat) => {
            const IconComponent = cat.icon;

            return (
              <Link
                key={cat.key}
                href={cat.href}
                style={{
                  background: 'linear-gradient(135deg, #0D0D0D 0%, #1F080A 55%, #6E0B10 85%, #B5121B 100%)',
                }}
                className="group block w-full border border-[#B5121B]/45 hover:border-[#ff3b46] rounded-2xl p-4 sm:p-6 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.99]"
              >
                <div className="flex items-center justify-between gap-3 sm:gap-5">
                  <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white group-hover:bg-[#B5121B] flex items-center justify-center flex-shrink-0 shadow-md transition-colors duration-200">
                      <IconComponent
                        className="w-5 h-5 sm:w-6 sm:h-6 text-[#B5121B] group-hover:text-white transition-colors"
                        strokeWidth={2.2}
                      />
                    </div>

                    <div className="min-w-0">
                      {/* Mobile Title */}
                      <h3 className="sm:hidden text-base font-black text-white tracking-tight uppercase truncate">
                        {cat.mobileTitle}
                      </h3>
                      {/* Desktop Title */}
                      <h3 className="hidden sm:block text-lg md:text-xl font-black text-white tracking-tight uppercase truncate">
                        {cat.desktopTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 font-medium mt-0.5 line-clamp-1">
                        {cat.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-4 flex-shrink-0">
                    <span className="bg-white text-[#B5121B] font-black text-[11px] sm:text-xs px-3 py-1.5 sm:px-4 sm:py-1.5 rounded-full uppercase tracking-wider shadow-sm whitespace-nowrap">
                      {loading ? '...' : `${cat.count} Ads`}
                    </span>

                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/40 group-hover:bg-white text-white group-hover:text-[#B5121B] border border-white/20 flex items-center justify-center transition-all">
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}