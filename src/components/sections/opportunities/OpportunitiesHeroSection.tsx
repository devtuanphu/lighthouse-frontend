"use client";

import { useState } from "react";
import Image from "next/image";

export default function OpportunitiesHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const filterTags = [
    { label: "Moot", active: false },
    { label: "Mock trial", active: false },
    { label: "Học bổng", active: false },
  ];

  return (
    <section className="relative min-h-[420px] flex items-center pt-28 lg:pt-32 pb-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80"
          alt="Opportunity Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title */}
          <h1 
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-wide"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            OPPORTUNITY
          </h1>
          
          {/* Subtitle */}
          <p className="text-gray-300 mb-8 text-sm md:text-base max-w-xl mx-auto">
            Nơi giới thiệu các cuộc thi, học bổng dành cho sinh viên và Luật gia
            tại <span className="text-accent font-medium">Việt Nam</span>
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-lg p-1.5 flex items-center shadow-xl max-w-xl mx-auto mb-6">
            <div className="flex items-center gap-2 px-3 text-gray-400">
              <span className="text-sm font-medium text-primary-bg">All</span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập tên họ cuộc thi/sự kiện nào..."
              className="flex-1 px-3 py-2.5 text-gray-700 outline-none text-sm border-l border-gray-200"
            />
            <button className="bg-accent hover:bg-accent-light text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <span className="text-gray-400 text-sm">Lọc theo loại: danh từ:</span>
            {filterTags.map((tag, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(tag.label)}
                className="text-accent hover:text-accent-light text-sm transition-colors hover:underline"
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Filter Options */}
          <div className="bg-primary-bg-light/80 backdrop-blur-sm rounded-xl p-6 max-w-md mx-auto">
            <p className="text-gray-400 text-sm mb-3 text-left">Loọc Theo:</p>
            <div className="space-y-2 text-left">
              <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-accent" />
                Cuộc thi Moot
              </label>
              <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                <input type="checkbox" className="w-4 h-4 accent-accent" />
                Cuộc thi mocktrail
              </label>
              <label className="flex items-center gap-2 text-white/80 cursor-pointer text-sm">
                <input type="checkbox" className="w-4 h-4 accent-accent" />
                Luật nhìn/Học bổng only
              </label>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
