"use client";

import { useState } from "react";
import Image from "next/image";

export default function DocumentsHeroSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOptions, setSearchOptions] = useState({
    searchInTitle: true,
    searchInContent: true,
    exactMatchOnly: false,
  });
  const [categories, setCategories] = useState({
    all: true,
    legalCases: true,
    civilLaw: true,
    criminalLaw: true,
    participation: true,
  });

  const popularTags = ["pháp luật kinh tế", "luật hình sự", "sở hữu trí tuệ"];

  return (
    <section className="relative min-h-[500px] flex items-center pt-28 lg:pt-32 pb-16">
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
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            BOOKSHELF
          </h1>
          <p className="text-accent mb-8 text-lg italic">
            Nơi giới thiệu những cuốn sách hay, bổ ích cho sinh viên luật
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-lg p-2 flex items-center shadow-xl max-w-2xl mx-auto mb-6">
            <div className="flex items-center gap-2 px-4 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nhập từ tìm kiếm hoặc cụm từ..."
              className="flex-1 px-4 py-3 text-gray-700 outline-none"
            />
            <button className="bg-accent hover:bg-accent-light text-white px-6 py-3 rounded-lg font-medium transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Popular Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <span className="text-gray-400 text-sm">Gợi ý tìm kiếm:</span>
            {popularTags.map((tag, index) => (
              <button
                key={index}
                onClick={() => setSearchQuery(tag)}
                className="text-accent hover:text-accent-light text-sm underline transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Search Options */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {/* Search Type */}
              <div>
                <h4 className="text-white font-medium mb-3">Loại tìm kiếm</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchOptions.searchInTitle}
                      onChange={(e) => setSearchOptions({ ...searchOptions, searchInTitle: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Tìm ở tiêu đề
                  </label>
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchOptions.searchInContent}
                      onChange={(e) => setSearchOptions({ ...searchOptions, searchInContent: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Tìm ở nội dung
                  </label>
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={searchOptions.exactMatchOnly}
                      onChange={(e) => setSearchOptions({ ...searchOptions, exactMatchOnly: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Chỉ khớp chính xác
                  </label>
                </div>
              </div>

              {/* Categories */}
              <div>
                <h4 className="text-white font-medium mb-3">Lọc theo chủ đề</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={categories.all}
                      onChange={(e) => setCategories({ ...categories, all: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Chọn tất cả
                  </label>
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={categories.legalCases}
                      onChange={(e) => setCategories({ ...categories, legalCases: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Luật kinh tế
                  </label>
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={categories.civilLaw}
                      onChange={(e) => setCategories({ ...categories, civilLaw: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Luật dân sự
                  </label>
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={categories.criminalLaw}
                      onChange={(e) => setCategories({ ...categories, criminalLaw: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Luật hình sự
                  </label>
                  <label className="flex items-center gap-2 text-white/80 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={categories.participation}
                      onChange={(e) => setCategories({ ...categories, participation: e.target.checked })}
                      className="w-4 h-4 accent-accent"
                    />
                    Luật tham nhũng
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
