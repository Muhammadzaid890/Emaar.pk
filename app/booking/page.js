'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import CustomSelect from '@/components/CustomSelect';
import ListingSkeleton from '@/components/ListingSkeleton';
import { EMAAR_TOWERS } from '@/lib/constants';
import { 
  Building2, MessageSquare, Phone, Bed, Bath, 
  Maximize2, CalendarClock, MapPin, Search, 
  CreditCard, Wallet 
} from 'lucide-react';

const DEFAULT_POSTER_NAME = "Clifton Properties";
const DEFAULT_PHONE = "03331234201";

export default function BookingPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTower, setSelectedTower] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadBookingData() {
      try {
        setLoading(true);
        const res = await fetch('/api/properties?intent=BOOKING');
        const data = await res.json();
        if (data.success) {
          setProperties(data.properties || []);
        }
      } catch (err) {
        console.error('Booking data load error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadBookingData();
  }, []);

  const formatPrice = (pkr) => {
    if (!pkr) return 'Demand on Call';
    if (pkr >= 10000000) return `PKR ${(pkr / 10000000).toFixed(2)} Crore`;
    if (pkr >= 100000) return `PKR ${(pkr / 100000).toFixed(2)} Lac`;
    return `PKR ${Number(pkr).toLocaleString()}`;
  };

  const getPosterName = (item) => item?.poster_name || item?.agent_name || DEFAULT_POSTER_NAME;
  const getPosterPhone = (item) => item?.poster_phone || item?.agent_phone || DEFAULT_PHONE;
  const formatWhatsAppPhone = (phone) => {
    const clean = String(phone).replace(/\D/g, '');
    return clean.startsWith('0') ? `92${clean.slice(1)}` : clean;
  };

  const allTowers = Array.from(
    new Set([...(EMAAR_TOWERS || []), 'Pearl Tower 3', 'Park Edge', 'Park Grand'])
  );

  const towerOptions = [
    { value: 'ALL', label: 'All Emaar Towers' },
    ...allTowers.map((t) => ({ value: t, label: t }))
  ];

  const filtered = properties.filter((p) => {
    const matchTower = selectedTower === 'ALL' || p.tower_name === selectedTower;
    const matchQuery = !searchQuery || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.tower_name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchTower && matchQuery;
  });

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col font-sans selection:bg-[#B5121B] selection:text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-2.5">
          <span className="text-[10px] font-black uppercase tracking-widest text-white bg-[#B5121B] px-3 py-1 rounded-full inline-block shadow-sm">
            Developer Direct Inventory
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight">
            Emaar Crescent Bay — Booking & Installment Plans
          </h1>
          <p className="text-xs text-[#555555] font-bold uppercase tracking-wider">
            Flexible down payment and customized monthly installment schedules
          </p>
        </div>
      </section>

      {/* Filters Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full">
        <div className="bg-[#111111] p-3.5 sm:p-4 rounded-3xl border border-[#B5121B]/40 shadow-lg grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Custom Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#B5121B] absolute left-4 top-3.5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search booking project or tower..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-300 text-xs font-bold text-[#111111] placeholder:text-[#666666] outline-none focus:border-[#B5121B] focus:ring-2 focus:ring-[#B5121B]/30 transition-all"
            />
          </div>

          {/* Luxury Custom Select */}
          <CustomSelect
            value={selectedTower}
            onChange={setSelectedTower}
            options={towerOptions}
            icon={Building2}
          />
        </div>
      </section>

      {/* Listing Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex-1 w-full space-y-4">
        <div className="flex items-center justify-between text-xs font-black text-[#555555] uppercase tracking-wider px-1">
          <span>Booking Slots Available ({filtered.length})</span>
          <span className="text-[#B5121B]">Flexible Schedules</span>
        </div>

        {/* Shimmer Effect vs Loaded Content */}
        {loading ? (
          <ListingSkeleton count={3} />
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300 space-y-2">
            <Building2 className="w-10 h-10 text-[#B5121B]/50 mx-auto" />
            <p className="text-xs font-black text-[#111111] uppercase tracking-wider">
              No booking plans found for the selected criteria.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((item) => {
              const posterName = getPosterName(item);
              const posterPhone = getPosterPhone(item);

              return (
                <div 
                  key={item.id} 
                  className="bg-white border border-slate-200 hover:border-[#B5121B] rounded-2xl p-4 sm:p-5 transition-all shadow-sm hover:shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-5 group"
                >
                  <div className="flex items-start sm:items-center gap-4 w-full md:w-auto">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden relative border border-slate-200">
                      <img 
                        src={item.image_url || 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80'} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                      <span className="absolute bottom-1.5 left-1.5 bg-[#B5121B] text-[9px] font-black uppercase text-white px-2 py-0.5 rounded shadow-sm">
                        Booking Open
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#111111] px-2.5 py-0.5 rounded flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-[#B5121B]" /> {item.tower_name}
                        </span>
                        <span className="text-[10px] font-bold uppercase text-[#111111] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded">
                          {item.unit_type}
                        </span>
                        {item.installment_duration && (
                          <span className="text-[10px] font-black text-[#B5121B] bg-[#B5121B]/10 border border-[#B5121B]/25 px-2 py-0.5 rounded flex items-center gap-1">
                            <CalendarClock className="w-3 h-3" /> {item.installment_duration}
                          </span>
                        )}
                      </div>

                      <h3 className="text-sm sm:text-base font-black text-[#111111] group-hover:text-[#B5121B] uppercase tracking-tight transition-colors">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-1 text-[11px] text-[#555555] font-semibold">
                        <MapPin className="w-3 h-3 text-[#B5121B]" /> Crescent Bay, DHA Phase 8, Karachi
                      </div>

                      {/* Breakdown: Down Payment & Monthly Installment */}
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold pt-1">
                        {item.down_payment_pkr > 0 && (
                          <span className="flex items-center gap-1 text-[#111111] bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                            <Wallet className="w-3 h-3 text-[#B5121B]" /> Down: PKR {Number(item.down_payment_pkr).toLocaleString()}
                          </span>
                        )}
                        {item.monthly_installment_pkr > 0 && (
                          <span className="flex items-center gap-1 text-white bg-[#111111] px-2.5 py-0.5 rounded">
                            <CreditCard className="w-3 h-3 text-[#ff3b46]" /> Monthly: PKR {Number(item.monthly_installment_pkr).toLocaleString()}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-xs font-bold text-[#444444] pt-1">
                        <span className="flex items-center gap-1">
                          <Bed className="w-3.5 h-3.5 text-[#B5121B]" /> {item.bedrooms || 2} Beds
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-[#B5121B]" /> {item.bathrooms || 2} Baths
                        </span>
                        <span className="flex items-center gap-1">
                          <Maximize2 className="w-3.5 h-3.5 text-[#B5121B]" /> {item.area_sqft} Sq. Ft
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-5 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                    <div className="text-left md:text-right">
                      <div className="text-[10px] font-bold text-[#555555] uppercase tracking-wider">Total Price</div>
                      <div className="text-base sm:text-lg font-black text-[#111111]">
                        {formatPrice(item.price_pkr)}
                      </div>
                      <div className="text-[10px] text-[#555555] font-semibold">
                        Official Advisor: <span className="text-[#111111] font-bold">{posterName}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <a
                        href={`https://wa.me/${formatWhatsAppPhone(posterPhone)}?text=AOA%20${encodeURIComponent(posterName)},%20I%20want%20to%20inquire%20about%20Installment%20Booking%20unit:%20${encodeURIComponent(item.title)}%20(${encodeURIComponent(item.tower_name)}).`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> Book Now
                      </a>
                      <a
                        href={`tel:${posterPhone}`}
                        className="bg-[#111111] hover:bg-[#262626] text-white font-black px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#ff3b46]" /> Call
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}