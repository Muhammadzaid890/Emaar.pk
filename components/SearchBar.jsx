'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Search, Home, Maximize2, Coins, 
  ChevronDown, Check, X, RotateCcw 
} from 'lucide-react';
import { EMAAR_TOWERS, UNIT_TYPES, AREA_RANGES, PRICE_RANGES } from '@/lib/constants';

export default function SearchBar({ onSearch }) {
  const [selectedTower, setSelectedTower] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  
  const [activeMenu, setActiveMenu] = useState(null);
  const containerRef = useRef(null);

  // Merge existing towers with Pearl Tower 3 and Park Edge (avoiding duplicates)
  const allTowers = Array.from(
    new Set([
      ...(EMAAR_TOWERS || []),
      'Pearl Tower 3',
      'Park Edge',
    ])
  );

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleToggle = (menuName) => {
    setActiveMenu((prev) => (prev === menuName ? null : menuName));
  };

  const handleReset = () => {
    setSelectedTower('');
    setSearchQuery('');
    setSelectedUnit('');
    setSelectedArea('');
    setSelectedPrice('');
    setActiveMenu(null);
    if (onSearch) {
      onSearch({ tower: '', query: '', unit: '', area: '', price: '' });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveMenu(null);
    if (onSearch) {
      onSearch({
        tower: selectedTower,
        query: searchQuery,
        unit: selectedUnit,
        area: selectedArea,
        price: selectedPrice,
      });
    }
  };

  const hasActiveFilters = Boolean(
    selectedTower || searchQuery || selectedUnit || selectedArea || selectedPrice
  );

  return (
    <div ref={containerRef} className="w-full max-w-5xl mx-auto relative z-50 select-none">
      <form
        onSubmit={handleSearchSubmit}
        className="bg-[#111111]/95 backdrop-blur-xl p-3.5 sm:p-5 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-[#B5121B]/40 space-y-3 relative z-40"
      >
        {/* Top Row: Tower, Search Location / Keyword, Unit Type */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3">
          
          {/* 1. Custom Tower Dropdown */}
          <div className={`md:col-span-4 relative ${activeMenu === 'tower' ? 'z-[9999]' : 'z-20'}`}>
            <button
              type="button"
              onClick={() => handleToggle('tower')}
              className={`w-full h-12 px-4 rounded-full border transition-all flex items-center justify-between text-left cursor-pointer ${
                activeMenu === 'tower'
                  ? 'border-[#B5121B] bg-white ring-2 ring-[#B5121B]/30'
                  : selectedTower
                  ? 'border-[#B5121B] bg-white font-black'
                  : 'border-slate-300 bg-white hover:border-[#B5121B]'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <MapPin className="w-4 h-4 flex-shrink-0 text-[#B5121B]" />
                <span className="text-xs font-black uppercase tracking-wider text-[#111111] truncate">
                  {selectedTower || 'Emaar Karachi'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#111111] transition-transform duration-200 ${
                  activeMenu === 'tower' ? 'rotate-180 text-[#B5121B]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === 'tower' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-14 w-full sm:w-72 bg-white rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.35)] border border-slate-200 p-2 z-[99999] max-h-64 overflow-y-auto"
                >
                  <div
                    onClick={() => {
                      setSelectedTower('');
                      setActiveMenu(null);
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-[#555555] hover:bg-slate-100 hover:text-[#111111] cursor-pointer flex items-center justify-between"
                  >
                    <span>All Towers</span>
                    {!selectedTower && <Check className="w-3.5 h-3.5 text-[#B5121B]" />}
                  </div>
                  {allTowers.map((tower, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedTower(tower);
                        setActiveMenu(null);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-between transition-colors ${
                        selectedTower === tower
                          ? 'bg-[#B5121B] text-white'
                          : 'text-[#111111] hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">{tower}</span>
                      {selectedTower === tower && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Direct Search Input */}
          <div className="md:col-span-4 relative z-10">
            <div className="w-full h-12 px-4 rounded-full border border-slate-300 bg-white hover:border-[#B5121B] focus-within:border-[#B5121B] focus-within:ring-2 focus-within:ring-[#B5121B]/30 transition-all flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[#B5121B] flex-shrink-0" />
              <input
                type="text"
                placeholder="SEARCH BY LOCATION / TOWER"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs font-black uppercase text-[#111111] placeholder:text-[#666666] outline-none tracking-wider"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[#555555] hover:text-[#111111] p-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 3. Custom Unit Type Dropdown */}
          <div className={`md:col-span-4 relative ${activeMenu === 'unit' ? 'z-[9999]' : 'z-20'}`}>
            <button
              type="button"
              onClick={() => handleToggle('unit')}
              className={`w-full h-12 px-4 rounded-full border transition-all flex items-center justify-between text-left cursor-pointer ${
                activeMenu === 'unit'
                  ? 'border-[#B5121B] bg-white ring-2 ring-[#B5121B]/30'
                  : selectedUnit
                  ? 'border-[#B5121B] bg-white font-black'
                  : 'border-slate-300 bg-white hover:border-[#B5121B]'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Home className="w-4 h-4 flex-shrink-0 text-[#B5121B]" />
                <span className="text-xs font-black uppercase tracking-wider text-[#111111] truncate">
                  {selectedUnit || 'Apartments'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#111111] transition-transform duration-200 ${
                  activeMenu === 'unit' ? 'rotate-180 text-[#B5121B]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === 'unit' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-14 w-full sm:w-72 bg-white rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.35)] border border-slate-200 p-2 z-[99999] max-h-64 overflow-y-auto"
                >
                  <div
                    onClick={() => {
                      setSelectedUnit('');
                      setActiveMenu(null);
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-[#555555] hover:bg-slate-100 hover:text-[#111111] cursor-pointer flex items-center justify-between"
                  >
                    <span>All Property Types</span>
                    {!selectedUnit && <Check className="w-3.5 h-3.5 text-[#B5121B]" />}
                  </div>
                  {UNIT_TYPES.map((unit, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedUnit(unit);
                        setActiveMenu(null);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-between transition-colors ${
                        selectedUnit === unit
                          ? 'bg-[#B5121B] text-white'
                          : 'text-[#111111] hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">{unit}</span>
                      {selectedUnit === unit && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Row: Area Range, Price Range, Search & Reset Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-3">
          
          {/* 4. Custom Area Dropdown */}
          <div className={`md:col-span-5 relative ${activeMenu === 'area' ? 'z-[9999]' : 'z-10'}`}>
            <button
              type="button"
              onClick={() => handleToggle('area')}
              className={`w-full h-12 px-4 rounded-full border transition-all flex items-center justify-between text-left cursor-pointer ${
                activeMenu === 'area'
                  ? 'border-[#B5121B] bg-white ring-2 ring-[#B5121B]/30'
                  : selectedArea
                  ? 'border-[#B5121B] bg-white font-black'
                  : 'border-slate-300 bg-white hover:border-[#B5121B]'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Maximize2 className="w-4 h-4 flex-shrink-0 text-[#B5121B]" />
                <span className="text-xs font-black uppercase tracking-wider text-[#111111] truncate">
                  {selectedArea || 'Area (Sq. Ft)'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#111111] transition-transform duration-200 ${
                  activeMenu === 'area' ? 'rotate-180 text-[#B5121B]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === 'area' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-14 w-full sm:w-72 bg-white rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.35)] border border-slate-200 p-2 z-[99999] max-h-64 overflow-y-auto"
                >
                  <div
                    onClick={() => {
                      setSelectedArea('');
                      setActiveMenu(null);
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-[#555555] hover:bg-slate-100 hover:text-[#111111] cursor-pointer flex items-center justify-between"
                  >
                    <span>Any Area Size</span>
                    {!selectedArea && <Check className="w-3.5 h-3.5 text-[#B5121B]" />}
                  </div>
                  {AREA_RANGES.map((area, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedArea(area);
                        setActiveMenu(null);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-between transition-colors ${
                        selectedArea === area
                          ? 'bg-[#B5121B] text-white'
                          : 'text-[#111111] hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">{area}</span>
                      {selectedArea === area && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 5. Custom Price Dropdown */}
          <div className={`md:col-span-5 relative ${activeMenu === 'price' ? 'z-[9999]' : 'z-10'}`}>
            <button
              type="button"
              onClick={() => handleToggle('price')}
              className={`w-full h-12 px-4 rounded-full border transition-all flex items-center justify-between text-left cursor-pointer ${
                activeMenu === 'price'
                  ? 'border-[#B5121B] bg-white ring-2 ring-[#B5121B]/30'
                  : selectedPrice
                  ? 'border-[#B5121B] bg-white font-black'
                  : 'border-slate-300 bg-white hover:border-[#B5121B]'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Coins className="w-4 h-4 flex-shrink-0 text-[#B5121B]" />
                <span className="text-xs font-black uppercase tracking-wider text-[#111111] truncate">
                  {selectedPrice || 'Price (PKR)'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#111111] transition-transform duration-200 ${
                  activeMenu === 'price' ? 'rotate-180 text-[#B5121B]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {activeMenu === 'price' && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-14 w-full sm:w-72 bg-white rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.35)] border border-slate-200 p-2 z-[99999] max-h-64 overflow-y-auto"
                >
                  <div
                    onClick={() => {
                      setSelectedPrice('');
                      setActiveMenu(null);
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-[#555555] hover:bg-slate-100 hover:text-[#111111] cursor-pointer flex items-center justify-between"
                  >
                    <span>Any Price Range</span>
                    {!selectedPrice && <Check className="w-3.5 h-3.5 text-[#B5121B]" />}
                  </div>
                  {PRICE_RANGES.map((price, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setSelectedPrice(price);
                        setActiveMenu(null);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-between transition-colors ${
                        selectedPrice === price
                          ? 'bg-[#B5121B] text-white'
                          : 'text-[#111111] hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate">{price}</span>
                      {selectedPrice === price && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 6. Buttons: SEARCH & Reset */}
          <div className="md:col-span-2 flex items-center gap-2 relative z-0">
            <button
              type="submit"
              className="flex-1 h-12 bg-[#B5121B] hover:bg-[#8E0D14] active:scale-95 text-white font-black rounded-full text-xs uppercase tracking-widest transition-all shadow-md shadow-[#B5121B]/30 flex items-center justify-center cursor-pointer"
            >
              SEARCH
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                title="Reset filters"
                className="w-12 h-12 flex-shrink-0 bg-white hover:bg-slate-100 text-[#B5121B] border border-slate-300 rounded-full flex items-center justify-center transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}