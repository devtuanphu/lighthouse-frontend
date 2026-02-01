"use client";

import { useState } from "react";
import Image from "next/image";

const tabs = [
  {
    id: "services",
    label: "Dịch vụ",
    title: "Dịch vụ pháp lý toàn diện",
    content:
      "Chúng tôi cung cấp đầy đủ các dịch vụ pháp lý từ tư vấn thành lập doanh nghiệp, soạn thảo hợp đồng, đến tranh tụng và bảo vệ quyền lợi. Mỗi dịch vụ đều được thiết kế riêng biệt phù hợp với nhu cầu cụ thể của từng khách hàng.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
  },
  {
    id: "vision",
    label: "Tầm nhìn",
    title: "Trở thành đối tác tin cậy",
    content:
      "Tầm nhìn của Lighthouse Legal là trở thành công ty luật hàng đầu Việt Nam, được biết đến với sự chuyên nghiệp, tận tâm và giải pháp sáng tạo. Chúng tôi không ngừng nỗ lực để mang đến những giá trị tốt nhất cho khách hàng.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    id: "values",
    label: "Giá trị",
    title: "Chính trực - Chuyên nghiệp - Tận tâm",
    content:
      "Giá trị cốt lõi của chúng tôi xây dựng trên ba trụ cột: Chính trực trong mọi giao dịch, Chuyên nghiệp trong từng hành động, và Tận tâm với mỗi khách hàng. Đây là kim chỉ nam cho mọi hoạt động của Lighthouse Legal.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80",
  },
];

export default function HighlightTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const activeContent = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <section className="section bg-body-bg relative z-30">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-[var(--accent-light)] font-medium uppercase tracking-wider text-sm">
            Tại sao chọn chúng tôi
          </span>
          <h2 className="section-title mt-2" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            Khám phá Lighthouse Legal
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)] text-white shadow-lg"
                  : "bg-[var(--primary-bg-light)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border border-[var(--border)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              {activeContent.title}
            </h3>
            <p className="text-[var(--text-secondary)] leading-relaxed text-lg mb-8">
              {activeContent.content}
            </p>
            <a href="#contact" className="btn-primary inline-flex">
              Tìm hiểu thêm
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={activeContent.image}
                alt={activeContent.title}
                fill
                className="object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-bg)]/50 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
