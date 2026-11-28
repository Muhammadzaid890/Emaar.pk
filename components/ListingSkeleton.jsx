'use client';

import React from 'react';

export default function ListingSkeleton({ count = 3 }) {
  return (
    <div className="space-y-4 w-full">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-sm animate-pulse"
        >
          {/* Left Image + Details Skeleton */}
          <div className="flex items-start sm:items-center gap-4 w-full md:w-auto flex-1">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-gradient-to-br from-[#111111] via-[#2A090D] to-[#B5121B]/35 flex-shrink-0" />

            <div className="space-y-2.5 flex-1">
              <div className="flex items-center gap-2">
                <div className="h-4 w-24 rounded-md bg-[#B5121B]/20" />
                <div className="h-4 w-16 rounded-md bg-slate-200" />
              </div>

              <div className="h-5 w-3/4 max-w-md rounded-md bg-[#111111]/15" />
              <div className="h-3.5 w-44 rounded-md bg-slate-200" />

              <div className="flex items-center gap-3 pt-1">
                <div className="h-3.5 w-16 rounded bg-slate-200" />
                <div className="h-3.5 w-16 rounded bg-slate-200" />
                <div className="h-3.5 w-20 rounded bg-slate-200" />
              </div>
            </div>
          </div>

          {/* Right Price + Buttons Skeleton */}
          <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 flex-shrink-0">
            <div className="space-y-1.5">
              <div className="h-3 w-16 rounded bg-slate-200 md:ml-auto" />
              <div className="h-5 w-28 rounded bg-[#111111]/15" />
            </div>

            <div className="flex items-center gap-2">
              <div className="h-10 w-24 rounded-xl bg-[#B5121B]/25" />
              <div className="h-10 w-16 rounded-xl bg-[#111111]/15" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}