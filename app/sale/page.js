'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ListingSkeleton from '@/components/ListingSkeleton';
import { EMAAR_TOWERS } from '@/lib/constants';
import { 
  Building2, MessageSquare, Phone, Bed, Bath, 
  Maximize2, MapPin, ChevronDown, ChevronUp, X, 
  ChevronLeft, ChevronRight, UserCheck
} from 'lucide-react';

const DEFAULT_POSTER_NAME = "Clifton Properties";
const ESTATE_NAME = "Clifton Properties";
const DEFAULT_PHONE = "03331234201";

const accordionGradientStyle = {
  background: 'linear-gradient(135deg, #0D0D0D 0%, #1F080A 55%, #6E0B10 85%, #B5121B 100%)',
};

export default function SalePage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openTowers, setOpenTowers] = useState({});

  // Detail Modal State
  const [selectedAd, setSelectedAd] = useState(null);
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    async function loadSaleData() {
      try {
        setLoading(true);
        const res = await fetch('/api/properties?intent=SALE');
        const data = await res.json();
        if (data.success) {
          setProperties(data.properties || []);
        }
      } catch (err) {
        console.error('Sale fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSaleData();
  }, []);

  const toggleTower = (towerName) => {
    setOpenTowers(prev => ({
      ...prev,
      [towerName]: !prev[towerName]
    }));
  };

  const formatPrice = (pkr) => {
    if (!pkr) return 'Demand on Call';
    if (pkr >= 10000000) return `PKR ${(pkr / 10000000).toFixed(2)} Crore`;
    if (pkr >= 100000) return `PKR ${(pkr / 100000).toFixed(2)} Lac`;
    return `PKR ${Number(pkr).toLocaleString()}`;
  };

  const getAdImages = (item) => {
    if (Array.isArray(item.images) && item.images.length > 0) return item.images;
    if (item.image_url) return [item.image_url];
    return ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'];
  };

  const getPosterName = (ad) => ad?.poster_name || ad?.agent_name || DEFAULT_POSTER_NAME;
  const getPosterPhone = (ad) => ad?.poster_phone || ad?.agent_phone || DEFAULT_PHONE;
  const formatWhatsAppPhone = (phone) => {
    const clean = String(phone).replace(/\D/g, '');
    return clean.startsWith('0') ? `92${clean.slice(1)}` : clean;
  };

  const openModal = (item) => {
    setSelectedAd(item);
    setCurrentImgIndex(0);
  };

  const closeModal = () => {
    setSelectedAd(null);
    setCurrentImgIndex(0);
  };

  // Park Edge hata diya gaya hai; Pearl Tower 3 shamil hai
  const allTowers = Array.from(
    new Set([...(EMAAR_TOWERS || []), 'Pearl Tower 3'])
  ).filter((t) => t !== 'Park Edge');

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col font-sans selection:bg-[#B5121B] selection:text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-2.5">
          <span className="text-[10px] font-black uppercase tracking-widest text-white bg-[#B5121B] px-3 py-1 rounded-full inline-block shadow-sm">
            Verified Inventory Directory
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#111111] uppercase tracking-tight">
            Emaar Crescent Bay Karachi — Towers Sale Directory
          </h1>
          <p className="text-xs text-[#555555] font-bold uppercase tracking-wider">
            Tower-wise verified units managed by {ESTATE_NAME}
          </p>
        </div>
      </section>

      {/* Main Accordion Listing Area */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-4">
        {loading ? (
          <ListingSkeleton count={4} />
        ) : (
          allTowers.map((towerName) => {
            const towerAds = properties.filter(p => p.tower_name === towerName);
            const isOpen = Boolean(openTowers[towerName]);

            return (
              <div key={towerName} className="space-y-2.5">
                {/* Tower Gradient Strip */}
                <button
                  type="button"
                  onClick={() => toggleTower(towerName)}
                  style={accordionGradientStyle}
                  className="w-full border border-[#B5121B]/45 hover:border-[#ff3b46] rounded-2xl p-3.5 sm:p-4 flex items-center justify-between shadow-lg hover:shadow-xl transition-all cursor-pointer select-none group"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="bg-white text-[#B5121B] text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-sm flex items-center">
                      {towerAds.length} Ads
                    </span>
                    <span className="text-sm sm:text-base font-black text-white uppercase tracking-wide">
                      {towerName}
                    </span>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-black/40 group-hover:bg-white text-white group-hover:text-[#B5121B] border border-white/20 flex items-center justify-center transition-all">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 transition-transform" />
                    ) : (
                      <ChevronDown className="w-4 h-4 transition-transform" />
                    )}
                  </div>
                </button>

                {/* Expanded Ads List */}
                {isOpen && (
                  <div className="pl-2 sm:pl-4 space-y-3 pt-1">
                    {towerAds.length === 0 ? (
                      <div className="p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-xs font-bold text-[#555555] uppercase text-center">
                        Is tower me filhal koi live ad available nahi hai.
                      </div>
                    ) : (
                      towerAds.map((ad) => {
                        const posterName = getPosterName(ad);
                        const posterPhone = getPosterPhone(ad);

                        return (
                          <div
                            key={ad.id}
                            onClick={() => openModal(ad)}
                            className="bg-white border border-slate-200 hover:border-[#B5121B] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all shadow-sm hover:shadow-lg cursor-pointer group"
                          >
                            {/* Ad Left Content */}
                            <div className="space-y-1.5 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black uppercase text-white bg-[#B5121B] px-2.5 py-0.5 rounded">
                                  {ad.unit_type}
                                </span>
                                <span className="text-[10px] font-bold text-[#555555] bg-slate-100 px-2 py-0.5 rounded">
                                  Floor {ad.floor_number || 1}
                                </span>
                              </div>

                              <h3 className="text-sm sm:text-base font-black text-[#111111] uppercase group-hover:text-[#B5121B] transition-colors">
                                {ad.title}
                              </h3>

                              <div className="flex items-center gap-1.5 text-xs font-bold text-[#444444]">
                                <UserCheck className="w-3.5 h-3.5 text-[#B5121B]" />
                                <span>{posterName} ({ESTATE_NAME})</span>
                              </div>

                              <div className="flex items-center gap-4 text-xs font-bold text-[#555555] pt-0.5">
                                <span className="flex items-center gap-1">
                                  <Bed className="w-3.5 h-3.5 text-[#B5121B]" /> {ad.bedrooms || 2} Bed
                                </span>
                                <span className="flex items-center gap-1">
                                  <Bath className="w-3.5 h-3.5 text-[#B5121B]" /> {ad.bathrooms || 2} Bath
                                </span>
                                <span className="flex items-center gap-1">
                                  <Maximize2 className="w-3.5 h-3.5 text-[#B5121B]" /> {ad.area_sqft} Sq. Ft
                                </span>
                              </div>
                            </div>

                            {/* Ad Right Side (Price, WhatsApp, Call) */}
                            <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end justify-between gap-3 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 flex-shrink-0">
                              <div className="text-left md:text-right">
                                <span className="text-[10px] font-black uppercase text-[#555555] tracking-wider block">Demand</span>
                                <span className="text-base sm:text-lg font-black text-[#111111]">
                                  {formatPrice(ad.price_pkr)}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 w-full sm:w-auto" onClick={(e) => e.stopPropagation()}>
                                <a
                                  href={`https://wa.me/${formatWhatsAppPhone(posterPhone)}?text=AOA%20${encodeURIComponent(posterName)},%20I%20am%20inquiring%20about%20${encodeURIComponent(ad.title)}%20(${encodeURIComponent(ad.tower_name)}).`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                                </a>
                                <a
                                  href={`tel:${posterPhone}`}
                                  className="bg-[#111111] hover:bg-[#262626] text-white font-black px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95"
                                >
                                  <Phone className="w-3.5 h-3.5 text-[#ff3b46]" /> Call
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </main>

      {/* ================= DETAIL MODAL POPUP ================= */}
      {selectedAd && (
        <div className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto">
            
            {/* Close (X) Icon */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 z-50 bg-[#111111] hover:bg-[#B5121B] text-white p-2.5 rounded-full transition-colors active:scale-90 cursor-pointer shadow-lg"
              title="Close Ad"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Slider */}
            <div className="relative w-full h-64 sm:h-96 bg-[#111111] select-none">
              {getAdImages(selectedAd).length > 0 && (
                <img
                  src={getAdImages(selectedAd)[currentImgIndex]}
                  alt={selectedAd.title}
                  className="w-full h-full object-cover"
                />
              )}

              {getAdImages(selectedAd).length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setCurrentImgIndex(prev => (prev - 1 + getAdImages(selectedAd).length) % getAdImages(selectedAd).length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#111111]/80 hover:bg-[#B5121B] text-white p-2 rounded-full cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentImgIndex(prev => (prev + 1) % getAdImages(selectedAd).length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#111111]/80 hover:bg-[#B5121B] text-white p-2 rounded-full cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  <span className="absolute bottom-3 right-3 bg-[#111111]/85 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                    {currentImgIndex + 1} / {getAdImages(selectedAd).length} Photos
                  </span>
                </>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-4 max-h-[50vh] overflow-y-auto">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black uppercase text-white bg-[#111111] px-2.5 py-0.5 rounded flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-[#B5121B]" /> {selectedAd.tower_name}
                </span>
                <span className="text-[10px] font-bold uppercase text-[#111111] bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded">
                  {selectedAd.unit_type}
                </span>
                <span className="text-[10px] font-black text-white bg-[#B5121B] px-2.5 py-0.5 rounded">
                  Floor {selectedAd.floor_number || 1}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#111111] uppercase tracking-tight">
                {selectedAd.title}
              </h2>

              <div className="flex items-center gap-1.5 text-xs text-[#555555] font-semibold">
                <MapPin className="w-4 h-4 text-[#B5121B]" /> Crescent Bay, DHA Phase 8, Karachi, Pakistan
              </div>

              {/* Dynamic Poster Attribution */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2 text-xs font-black text-[#111111]">
                <UserCheck className="w-4 h-4 text-[#B5121B]" />
                <span>Verified Direct Listing by {getPosterName(selectedAd)} ({ESTATE_NAME})</span>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-3 gap-3 p-3.5 bg-[#111111] rounded-2xl text-center text-white">
                <div>
                  <span className="text-[10px] font-bold text-[#CCCCCC] uppercase block">Bedrooms</span>
                  <span className="text-sm font-black text-white">{selectedAd.bedrooms || 2} Bed</span>
                </div>
                <div className="border-x border-white/15">
                  <span className="text-[10px] font-bold text-[#CCCCCC] uppercase block">Bathrooms</span>
                  <span className="text-sm font-black text-white">{selectedAd.bathrooms || 2} Bath</span>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#CCCCCC] uppercase block">Area Size</span>
                  <span className="text-sm font-black text-white">{selectedAd.area_sqft} Sq. Ft</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1 pt-1">
                <span className="text-xs font-black uppercase text-[#111111] tracking-wider block">Description</span>
                <p className="text-xs text-[#444444] leading-relaxed font-medium">
                  {selectedAd.description || `Prime property located at ${selectedAd.tower_name}, Crescent Bay, DHA Phase 8 Karachi. Offering panoramic views, modern finishes, 3-tier security, and private parking.`}
                </p>
              </div>

              {/* Price & Action Strip */}
              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-[#555555] uppercase tracking-wider block">Demand Price</span>
                  <span className="text-xl sm:text-2xl font-black text-[#111111]">
                    {formatPrice(selectedAd.price_pkr)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <a
                    href={`tel:${getPosterPhone(selectedAd)}`}
                    className="flex-1 sm:flex-none h-11 px-5 bg-[#111111] hover:bg-[#262626] text-white font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Phone className="w-4 h-4 text-[#ff3b46]" /> Call
                  </a>
                  <a
                    href={`https://wa.me/${formatWhatsAppPhone(getPosterPhone(selectedAd))}?text=AOA%20${encodeURIComponent(getPosterName(selectedAd))},%20I%20am%20inquiring%20about%20${encodeURIComponent(selectedAd.title)}%20(${encodeURIComponent(selectedAd.tower_name)}).`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none h-11 px-5 bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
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