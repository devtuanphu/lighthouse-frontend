"use client";

import { useState } from "react";
import Image from "next/image";

export default function PeopleHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative min-h-[400px] flex items-center pt-28 lg:pt-32 pb-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=80"
          alt="Library Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo/Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
              <svg className="w-8 h-8 text-accent" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 tracking-wide">
            <span style={{ fontFamily: 'var(--font-playfair), serif' }}>THE HUMANS OF</span>
          </h1>
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-accent mb-6 italic"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            Law
          </h2>
          
          {/* Subtitle */}
          <p className="text-gray-300 mb-8 text-sm md:text-base max-w-2xl mx-auto">
            Podcast dành cho sinh viên, Luật gia và nhiều khía cạnh, kinh
            nghiệm về ngành Luật từ các khách mời uy tín
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-lg p-1.5 flex items-center shadow-xl max-w-xl mx-auto mb-6">
            <div className="flex items-center gap-2 px-3 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập tên họ khách mời nào..."
              className="flex-1 px-3 py-2.5 text-gray-700 outline-none text-sm"
            />
            <button className="bg-accent hover:bg-accent-light text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Filter Options */}
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <label className="flex items-center gap-2 text-white/80 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-accent" />
              Luật sư / Thực
            </label>
            <label className="flex items-center gap-2 text-white/80 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-accent" />
              Sinh viên ngành luật
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
