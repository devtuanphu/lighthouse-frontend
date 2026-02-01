"use client";

import { useState } from "react";
import Image from "next/image";

export default function ConnectHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const filters = [
    { label: "Trường", icon: "🏛" },
    { label: "CLB Trường học sinh", icon: "👥" },
    { label: "Luật Pháp", icon: "⚖️" },
  ];

  const categories = [
    { label: "Tìm kiếm CLB Organization", active: true },
    { label: "Công ty/Thương mại", active: false },
    { label: "Luật Pháp", active: false },
  ];

  return (
    <section className="relative min-h-[400px] flex items-center pt-28 lg:pt-32 pb-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
          alt="Connection Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title */}
          <h1 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-wide"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            CONNECTION
          </h1>
          
          {/* Subtitle */}
          <p className="text-gray-300 mb-8 text-sm md:text-base max-w-xl mx-auto">
            Nơi giới thiệu các công ty luật, tổ chức và CLB cho các sinh viên,
            luật gia tìm hiểu
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-lg p-1.5 flex items-center shadow-xl max-w-xl mx-auto mb-8">
            <div className="flex items-center gap-2 px-3 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm các tổ chức/công ty/câu lạc bộ..."
              className="flex-1 px-3 py-2.5 text-gray-700 outline-none text-sm"
            />
            <button className="bg-accent hover:bg-accent-light text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <span className="text-gray-400 text-sm">Gợi ý:</span>
            {filters.map((filter, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(filter.label)}
                className="text-accent hover:text-accent-light text-sm transition-colors hover:underline flex items-center gap-1"
              >
                <span>{filter.icon}</span>
                <span>{filter.label}</span>
              </button>
            ))}
          </div>

          {/* Categories */}
          <div className="bg-primary-bg-light/80 backdrop-blur-sm rounded-xl p-6 max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-4 text-left">
              {/* Left Column */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-accent" />
                  Tìm kiếm tất
                </label>
                <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                  <input type="checkbox" className="w-4 h-4 accent-accent" />
                  CLB Trường hợp luật
                </label>
                <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                  <input type="checkbox" className="w-4 h-4 accent-accent" />
                  Luật Pháp/Giáo dục
                </label>
              </div>
              
              {/* Right Column */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                  <input type="checkbox" className="w-4 h-4 accent-accent" />
                  Công ty/Thương mại
                </label>
                <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                  <input type="checkbox" className="w-4 h-4 accent-accent" />
                  Luật Pháp
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
