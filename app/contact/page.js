'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomSelect from '@/components/CustomSelect';
import { EMAAR_TOWERS } from '@/lib/constants';
import { 
  Building2, Phone, MapPin, MessageSquare, 
  Clock, ShieldCheck, Send, User, HelpCircle 
} from 'lucide-react';

const OWNER_NAME = "Zeshan Khurshid";
const ESTATE_NAME = "Sadaf Estate";
const PHONE_NUMBER = "03331234201";
const WHATSAPP_RAW = "923331234201";

export default function ContactPage() {
  const allTowers = Array.from(
    new Set([...(EMAAR_TOWERS || []), 'Pearl Tower 3', 'Park Edge'])
  );

  const [form, setForm] = useState({
    name: '',
    phone: '',
    purpose: 'BUY',
    tower: allTowers[0] || 'Coral Tower 1',
    message: ''
  });

  const purposeOptions = [
    { value: 'BUY', label: 'Buying an Apartment' },
    { value: 'RENT', label: 'Renting a Residence' },
    { value: 'BOOKING', label: 'New Booking & Installment Plan' },
    { value: 'SELL', label: 'Listing / Selling My Property' },
  ];

  const towerOptions = [
    { value: 'Any Tower', label: 'Any / General Inquiry' },
    ...allTowers.map(t => ({ value: t, label: t }))
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const encodedMsg = encodeURIComponent(
      `AOA Zeshan Bhai,\n\nMy Name: ${form.name}\nContact: ${form.phone}\nRequirement: ${form.purpose}\nTower Preference: ${form.tower}\nDetails: ${form.message || 'Looking for available options'}`
    );
    window.open(`https://wa.me/${WHATSAPP_RAW}?text=${encodedMsg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col font-sans selection:bg-[#B5121B] selection:text-white">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-2.5">
          <span className="text-[10px] font-black uppercase tracking-widest text-white bg-[#B5121B] px-3 py-1 rounded-full inline-block shadow-sm">
            Principal Advisory
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight">
            Connect With Emaar Crescent Bay Specialists
          </h1>
          <p className="text-xs sm:text-sm text-[#555555] font-bold uppercase tracking-wider">
            Direct inventory access, transparent documentation & private sea-facing viewings
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Official Advisory Details with Black-to-Red Gradient */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Consultant Profile Card */}
            <div
              style={{
                background: 'linear-gradient(135deg, #0D0D0D 0%, #1F080A 55%, #6E0B10 85%, #B5121B 100%)',
                color: '#FFFFFF',
              }}
              className="border border-[#B5121B]/45 rounded-3xl p-6 sm:p-7 shadow-xl space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-[#B5121B] flex-shrink-0 shadow-md">
                  <Building2 className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#ff3b46] block">
                    Lead Portfolio Consultant
                  </span>
                  <h2 className="text-xl font-black text-white uppercase tracking-tight">
                    {OWNER_NAME}
                  </h2>
                  <span className="text-xs font-bold text-white/80 uppercase tracking-wider block mt-0.5">
                    {ESTATE_NAME}
                  </span>
                </div>
              </div>

              <div className="space-y-3.5 pt-4 border-t border-white/15">
                <div className="flex items-start gap-3.5 text-xs">
                  <MapPin className="w-4 h-4 text-[#ff3b46] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black text-white uppercase block">Site Location</span>
                    <span className="text-white/85 font-medium">
                      Emaar Crescent Bay, Phase 8 DHA, Karachi, Sindh, Pakistan
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-xs">
                  <Phone className="w-4 h-4 text-[#ff3b46] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black text-white uppercase block">Direct Line</span>
                    <a href={`tel:${PHONE_NUMBER}`} className="text-white font-bold hover:underline">
                      +92 333 1234201
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-xs">
                  <Clock className="w-4 h-4 text-[#ff3b46] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black text-white uppercase block">Office Hours</span>
                    <span className="text-white/85 font-medium">
                      Monday to Saturday: 10:00 AM – 7:30 PM (Site visits on appointment)
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_RAW}?text=AOA%20Zeshan%20Bhai,%20I%20want%20to%20consult%20regarding%20Emaar%20Crescent%20Bay%20properties.`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white hover:bg-slate-100 text-[#B5121B] font-black py-3 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" /> WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="bg-black/60 hover:bg-black text-white border border-white/25 font-black py-3 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Phone className="w-4 h-4 text-[#ff3b46]" /> Call Direct
                </a>
              </div>
            </div>

            {/* Verification Guarantee Card with Subtle Red-Black Gradient */}
            <div
              style={{
                background: 'linear-gradient(135deg, #111111 0%, #2A090D 65%, #750B12 100%)',
                color: '#FFFFFF',
              }}
              className="border border-[#B5121B]/40 rounded-3xl p-5 space-y-2 shadow-lg"
            >
              <div className="flex items-center gap-2 text-xs font-black text-white uppercase">
                <ShieldCheck className="w-4 h-4 text-[#ff3b46]" /> Verified Seafront Portfolio
              </div>
              <p className="text-[11px] text-white/85 font-medium leading-relaxed">
                All inventory listings provided by {ESTATE_NAME} are cross-referenced directly with original allotment papers and official developer ledger records.
              </p>
            </div>

          </div>

          {/* Right Column: Custom Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#B5121B] block mb-1">
                  Fast Direct Inquiry
                </span>
                <h3 className="text-xl font-black text-[#111111] uppercase tracking-tight">
                  Schedule A Viewing Or Request Pricing
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-black uppercase text-[#111111] block mb-1.5 ml-1">
                      Your Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#B5121B] absolute left-4 top-3.5 pointer-events-none" />
                      <input
                        required
                        type="text"
                        placeholder="Enter full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 text-xs font-bold text-[#111111] placeholder:text-[#666666] outline-none focus:border-[#B5121B] focus:ring-2 focus:ring-[#B5121B]/25 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-black uppercase text-[#111111] block mb-1.5 ml-1">
                      Phone / WhatsApp Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#B5121B] absolute left-4 top-3.5 pointer-events-none" />
                      <input
                        required
                        type="tel"
                        placeholder="0300 1234567"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-300 text-xs font-bold text-[#111111] placeholder:text-[#666666] outline-none focus:border-[#B5121B] focus:ring-2 focus:ring-[#B5121B]/25 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* CustomSelect Dropdowns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-black uppercase text-[#111111] block mb-1.5 ml-1">
                      Inquiry Requirement
                    </label>
                    <CustomSelect
                      value={form.purpose}
                      onChange={(val) => setForm({ ...form, purpose: val })}
                      options={purposeOptions}
                      icon={HelpCircle}
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-black uppercase text-[#111111] block mb-1.5 ml-1">
                      Preferred Tower
                    </label>
                    <CustomSelect
                      value={form.tower}
                      onChange={(val) => setForm({ ...form, tower: val })}
                      options={towerOptions}
                      icon={Building2}
                    />
                  </div>
                </div>

                {/* Additional Note */}
                <div>
                  <label className="text-[11px] font-black uppercase text-[#111111] block mb-1.5 ml-1">
                    Specific Requirements (Bedrooms, Floor, Sea View Preference)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter details e.g., Looking for 3 bed corner unit in Reef or Coral with clear ocean view on flexible terms."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full p-4 rounded-2xl border border-slate-300 text-xs font-bold text-[#111111] placeholder:text-[#666666] outline-none focus:border-[#B5121B] focus:ring-2 focus:ring-[#B5121B]/25 transition-all"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full bg-[#B5121B] hover:bg-[#8E0D14] text-white font-black py-4 rounded-full text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer mt-2"
                >
                  <Send className="w-4 h-4" /> Send Direct Inquiry On WhatsApp
                </button>
              </form>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}