"use client";

import { useState } from "react";
import Image from "next/image";

const categories = ["Tất cả", "Doanh nghiệp", "Sở hữu trí tuệ", "Bất động sản", "Tranh tụng"];

const services = [
  {
    id: 1,
    title: "Tư vấn thành lập doanh nghiệp",
    category: "Doanh nghiệp",
    description: "Hỗ trợ thành lập công ty, soạn thảo điều lệ và các thủ tục pháp lý.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    badge: "Hot",
  },
  {
    id: 2,
    title: "Đăng ký nhãn hiệu",
    category: "Sở hữu trí tuệ",
    description: "Bảo vệ thương hiệu và tài sản trí tuệ của bạn trước pháp luật.",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&q=80",
    badge: null,
  },
  {
    id: 3,
    title: "Tư vấn hợp đồng bất động sản",
    category: "Bất động sản",
    description: "Soạn thảo và thẩm định hợp đồng mua bán, cho thuê bất động sản.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=80",
    badge: null,
  },
  {
    id: 4,
    title: "Giải quyết tranh chấp",
    category: "Tranh tụng",
    description: "Đại diện và bảo vệ quyền lợi khách hàng tại tòa án các cấp.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
    badge: "Mới",
  },
  {
    id: 5,
    title: "Soạn thảo hợp đồng",
    category: "Doanh nghiệp",
    description: "Soạn thảo, rà soát các loại hợp đồng kinh doanh thương mại.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    badge: null,
  },
  {
    id: 6,
    title: "Bản quyền phần mềm",
    category: "Sở hữu trí tuệ",
    description: "Đăng ký và bảo hộ quyền tác giả cho phần mềm, ứng dụng.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80",
    badge: null,
  },
];

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filteredServices =
    activeCategory === "Tất cả"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="section bg-body-bg relative z-30">
      <div className="container">
        <div className="text-center mb-12">
          <span className="text-accent-light font-medium uppercase tracking-wider text-sm">
            Dịch vụ của chúng tôi
          </span>
          <h2 className="section-title mt-2" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            Giải pháp pháp lý toàn diện
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto mt-4">
            Khám phá các dịch vụ tư vấn pháp lý chuyên nghiệp, được thiết kế riêng 
            để đáp ứng nhu cầu cụ thể của bạn.
          </p>
        </div>

        {/* Filter Buttons - Horizontal scroll on mobile */}
        <div className="flex overflow-x-auto pb-4 mb-8 md:mb-12 md:pb-0 md:overflow-visible md:flex-wrap md:justify-center gap-3 -mx-5 px-5 md:mx-0 md:px-0 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-accent text-white"
                  : "bg-primary-bg text-text-muted border border-border hover:border-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid - Optimized for mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          {filteredServices.map((service) => (
            <div key={service.id} className="card group cursor-pointer relative">
              {/* Badge */}
              {service.badge && (
                <div className="absolute top-4 right-4 z-10 bg-linear-to-r from-accent to-accent-light text-white text-xs font-bold px-3 py-1 rounded-full">
                  {service.badge}
                </div>
              )}

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-primary-bg-light to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-accent-light text-xs font-medium uppercase tracking-wider">
                  {service.category}
                </span>
                <h3 className="text-lg font-semibold text-text-primary mt-2 mb-3 group-hover:text-accent-light transition-colors">
                  {service.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <a href="#contact" className="btn-secondary inline-flex">
            Xem tất cả dịch vụ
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
      </div>
    </section>
  );
}
