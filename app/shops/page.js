'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ListingSkeleton from '@/components/ListingSkeleton';
import {
  Store,
  MessageSquare,
  Phone,
  Maximize2,
  MapPin,
  Search,
  UserCheck,
  Tag,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const DEFAULT_POSTER_NAME = 'Clifton Properties';
const ESTATE_NAME = 'Clifton Properties';
const DEFAULT_PHONE = '03331234201';

export default function ShopsPage() {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPurpose, setSelectedPurpose] = useState('SALE'); // 'SALE' | 'RENT' | 'BOOKING'
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [selectedShop, setSelectedShop] = useState(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    async function loadShopsData() {
      try {
        setLoading(true);
        const res = await fetch('/api/properties');
        const data = await res.json();
        if (data.success) {
          const allProps = data.properties || [];
          const onlyShops = allProps.filter(
            (p) =>
              String(p.unit_type || '').toUpperCase().includes('SHOP') ||
              String(p.category || '').toUpperCase().includes('SHOP') ||
              Boolean(p.is_shop)
          );
          setShops(onlyShops);
        }
      } catch (err) {
        console.error('Shops fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadShopsData();
  }, []);

  const formatPrice = (item) => {
    const pkr = Number(item.price_pkr) || 0;
    if (!pkr) return 'Demand on Call';
    const suffix = item.purpose === 'RENT' ? ' / Month' : '';
    if (pkr >= 10000000) return `PKR ${(pkr / 10000000).toFixed(2)} Crore${suffix}`;
    if (pkr >= 100000) return `PKR ${(pkr / 100000).toFixed(2)} Lac${suffix}`;
    return `PKR ${pkr.toLocaleString()}${suffix}`;
  };

  const getCustomLocation = (item) =>
    item?.custom_location ||
    item?.location ||
    item?.tower_name ||
    '';

  const getShopImages = (item) => {
    if (Array.isArray(item.images) && item.images.length > 0) return item.images;
    if (item.image_url) return [item.image_url];
    return ['https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'];
  };

  const getPosterName = (ad) => ad?.poster_name || ad?.agent_name || DEFAULT_POSTER_NAME;
  const getPosterPhone = (ad) => ad?.poster_phone || ad?.agent_phone || DEFAULT_PHONE;
  const formatWhatsAppPhone = (phone) => {
    const clean = String(phone).replace(/\D/g, '');
    return clean.startsWith('0') ? `92${clean.slice(1)}` : clean;
  };

  const openModal = (shop) => {
    setSelectedShop(shop);
    setCurrentImgIndex(0);
  };

  const closeModal = () => {
    setSelectedShop(null);
    setCurrentImgIndex(0);
  };

  const purposeTabs = [
    { id: 'SALE', label: 'Sale' },
    { id: 'RENT', label: 'Rent' },
    { id: 'BOOKING', label: 'Booking' },
  ];

  const filteredShops = shops.filter((s) => {
    const matchPurpose = String(s.purpose || 'SALE').toUpperCase() === selectedPurpose;
    const locText = getCustomLocation(s).toLowerCase();
    const titleText = String(s.title || '').toLowerCase();
    const q = searchQuery.trim().toLowerCase();
    const matchQuery = !q || titleText.includes(q) || locText.includes(q);
    return matchPurpose && matchQuery;
  });

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col font-sans selection:bg-[#B5121B] selection:text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-2.5">
          <span className="text-[10px] font-black uppercase tracking-widest text-white bg-[#B5121B] px-3 py-1 rounded-full inline-block shadow-sm">
            Commercial Shops Directory
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight">
            Emaar Crescent Bay — Commercial Shops
          </h1>
          <p className="text-xs text-[#555555] font-bold uppercase tracking-wider">
            Select Sale, Rent, or Booking to view available shops managed by {ESTATE_NAME}
          </p>
        </div>
      </section>

      {/* Sale / Rent / Booking Selector & Search */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 w-full space-y-4">
        <div
          style={{
            background: 'linear-gradient(135deg, #0D0D0D 0%, #1F080A 55%, #6E0B10 85%, #B5121B 100%)',
          }}
          className="p-3.5 sm:p-4 rounded-3xl border border-[#B5121B]/45 shadow-lg flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3"
        >
          {/* Sale / Rent / Booking Buttons */}
          <div className="grid grid-cols-3 gap-2 md:w-auto">
            {purposeTabs.map((tab) => {
              const active = selectedPurpose === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedPurpose(tab.id)}
                  className={`px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    active
                      ? 'bg-white text-[#B5121B] shadow-md'
                      : 'bg-black/40 text-white hover:bg-black/65 border border-white/15'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative flex-1 md:max-w-sm">
            <Search className="w-4 h-4 text-[#B5121B] absolute left-4 top-3.5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search shop or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-white border border-slate-300 text-xs font-bold text-[#111111] placeholder:text-[#666666] outline-none focus:border-[#B5121B]"
            />
          </div>
        </div>
      </section>

      {/* Shops Listing Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex-1 w-full space-y-4">
        <div className="flex items-center justify-between text-xs font-black text-[#555555] uppercase tracking-wider px-1">
          <span>
            {selectedPurpose} Shops ({filteredShops.length})
          </span>
          <span className="text-[#B5121B]">Direct Commercial Units</span>
        </div>

        {loading ? (
          <ListingSkeleton count={3} />
        ) : filteredShops.length === 0 ? (
          <div className="p-16 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300 space-y-2">
            <Store className="w-10 h-10 text-[#B5121B]/50 mx-auto" />
            <p className="text-xs font-black text-[#111111] uppercase tracking-wider">
              {selectedPurpose.toLowerCase()} no shops are available.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredShops.map((shop) => {
              const posterName = getPosterName(shop);
              const posterPhone = getPosterPhone(shop);
              const shopLocation = getCustomLocation(shop);

              return (
                <div
                  key={shop.id}
                  onClick={() => openModal(shop)}
                  className="bg-white border border-slate-200 hover:border-[#B5121B] rounded-2xl p-4 sm:p-5 transition-all shadow-sm hover:shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-5 cursor-pointer group"
                >
                  <div className="flex items-start sm:items-center gap-4 w-full md:w-auto">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden relative border border-slate-200">
                      <img
                        src={getShopImages(shop)[0]}
                        alt={shop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute bottom-1.5 left-1.5 bg-[#B5121B] text-[9px] font-black uppercase text-white px-2 py-0.5 rounded shadow-sm">
                        {shop.purpose || selectedPurpose}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#111111] px-2.5 py-0.5 rounded flex items-center gap-1">
                          <Store className="w-3 h-3 text-[#B5121B]" /> Shop
                        </span>
                        <span className="text-[10px] font-black uppercase text-[#B5121B] bg-[#B5121B]/10 border border-[#B5121B]/25 px-2.5 py-0.5 rounded flex items-center gap-1">
                          <Tag className="w-3 h-3" /> {shop.purpose || selectedPurpose}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-black text-[#111111] group-hover:text-[#B5121B] uppercase tracking-tight transition-colors">
                        {shop.title}
                      </h3>

                      {shopLocation && (
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#111111]">
                          <MapPin className="w-3.5 h-3.5 text-[#B5121B] flex-shrink-0" />
                          <span>{shopLocation}</span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#444444] pt-0.5">
                        <span className="flex items-center gap-1">
                          <UserCheck className="w-3.5 h-3.5 text-[#B5121B]" /> {posterName} ({ESTATE_NAME})
                        </span>
                        {shop.area_sqft > 0 && (
                          <span className="flex items-center gap-1">
                            <Maximize2 className="w-3.5 h-3.5 text-[#B5121B]" /> {shop.area_sqft} Sq. Ft
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between md:justify-end gap-5 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="text-left md:text-right">
                      <div className="text-[10px] font-bold text-[#555555] uppercase tracking-wider">
                        {shop.purpose === 'RENT' ? 'Monthly Rent' : 'Price / Demand'}
                      </div>
                      <div className="text-base sm:text-lg font-black text-[#111111]">
                        {formatPrice(shop)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <a
                        href={`https://wa.me/${formatWhatsAppPhone(posterPhone)}?text=AOA%20${encodeURIComponent(posterName)},%20I%20want%20to%20inquire%20about%20Shop%20(${shop.purpose || selectedPurpose}):%20${encodeURIComponent(shop.title)}${shopLocation ? `%20at%20${encodeURIComponent(shopLocation)}` : ''}.`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                      >
                        <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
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

      {/* Shop Detail Modal */}
      {selectedShop && (
        <div className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-50 bg-[#111111] hover:bg-[#B5121B] text-white p-2.5 rounded-full transition-colors cursor-pointer shadow-lg"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-64 sm:h-96 bg-[#111111] select-none">
              <img
                src={getShopImages(selectedShop)[currentImgIndex]}
                alt={selectedShop.title}
                className="w-full h-full object-cover"
              />

              {getShopImages(selectedShop).length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImgIndex(
                        (prev) => (prev - 1 + getShopImages(selectedShop).length) % getShopImages(selectedShop).length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#111111]/80 hover:bg-[#B5121B] text-white p-2 rounded-full cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImgIndex((prev) => (prev + 1) % getShopImages(selectedShop).length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#111111]/80 hover:bg-[#B5121B] text-white p-2 rounded-full cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-4 max-h-[50vh] overflow-y-auto">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase text-white bg-[#111111] px-2.5 py-0.5 rounded">
                  Shop
                </span>
                <span className="text-[10px] font-black uppercase text-white bg-[#B5121B] px-2.5 py-0.5 rounded">
                  {selectedShop.purpose || selectedPurpose}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#111111] uppercase tracking-tight">
                {selectedShop.title}
              </h2>

              {getCustomLocation(selectedShop) && (
                <div className="flex items-center gap-1.5 text-xs text-[#111111] font-bold">
                  <MapPin className="w-4 h-4 text-[#B5121B]" /> {getCustomLocation(selectedShop)}
                </div>
              )}

              {selectedShop.description && (
                <p className="text-xs text-[#444444] leading-relaxed font-medium">
                  {selectedShop.description}
                </p>
              )}

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-[#555555] uppercase tracking-wider block">
                    {selectedShop.purpose === 'RENT' ? 'Monthly Rent' : 'Price / Demand'}
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-[#111111]">
                    {formatPrice(selectedShop)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <a
                    href={`tel:${getPosterPhone(selectedShop)}`}
                    className="flex-1 sm:flex-none h-11 px-5 bg-[#111111] hover:bg-[#262626] text-white font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#ff3b46]" /> Call
                  </a>
                  <a
                    href={`https://wa.me/${formatWhatsAppPhone(getPosterPhone(selectedShop))}?text=AOA%20${encodeURIComponent(getPosterName(selectedShop))},%20I%20want%20to%20inquire%20about%20Shop%20(${selectedShop.purpose || selectedPurpose}):%20${encodeURIComponent(selectedShop.title)}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none h-11 px-5 bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}