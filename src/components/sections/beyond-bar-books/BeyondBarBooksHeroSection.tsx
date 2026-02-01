"use client";

import { useState } from "react";
import Image from "next/image";

export default function BeyondBarBooksHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const filterTags = [
    { label: "Luật kinh Doanh", active: false },
    { label: "Công nghệ/luật", active: false },
    { label: "Hình sự/tố", active: false },
    { label: "Dân sự", active: false },
  ];

  const stats = [
    { label: "Tất cả", value: "Bài viết" },
    { label: "Lượt đọc bài/ngày", value: "3k+", icon: "👁" },
    { label: "Bài viết 1 ngày/tuần", value: "1", icon: "📅" },
  ];

  return (
    <section className="relative min-h-[450px] flex items-center pt-28 lg:pt-32 pb-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=80"
          alt="Library Background"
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
            BEYOND THE BAR & BOOKS
          </h1>
          
          {/* Subtitle */}
          <p className="text-gray-300 mb-8 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            BEYOND THE BAR & BOOKS là nơi chia sẻ những bài viết cá nhân
            của LDM và các bạn sinh viên về những cuốn sách hay chúng mình
            đã đọc những vẻ luật, kinh nghiệm cá nhân...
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
              placeholder="Tìm kiếm tựa bài viết bất kì..."
              className="flex-1 px-3 py-2.5 text-gray-700 outline-none text-sm"
            />
            <button className="bg-accent hover:bg-accent-light text-white px-4 py-2.5 rounded-lg font-medium transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8">
            <span className="text-gray-400 text-sm">Gợi ý tìm kiếm:</span>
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

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <span className="text-white text-sm">Tất cả:</span>
              <span className="text-accent text-sm font-medium">Bài viết</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">👁</span>
              <span className="text-white text-sm">Lượt đọc bài/ngày:</span>
              <span className="text-accent text-sm font-medium">3k+</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">📅</span>
              <span className="text-white text-sm">Cập nhật 1 tuần/ngày:</span>
              <span className="text-accent text-sm font-medium">4Thứ</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
