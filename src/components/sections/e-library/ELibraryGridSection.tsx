"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt?: string;
  image: string;
  category: string;
  categoryColor: string;
  featured?: boolean;
}

const featuredArticles: Article[] = [
  {
    id: 1,
    slug: "phap-luat-quyen-don-phuong-cham-dut-hop-dong",
    title: "Pháp luật về quyền đơn phương chấm dứt hợp đồng lao động của người lao động, qua thực tiễn tại các doanh nghiệp tại Gia Lai",
    excerpt: "Công ty Nhà nước thực tiễn tại các nam và tiểu...",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
    category: "Luật Lao động",
    categoryColor: "bg-accent",
    featured: true
  },
  {
    id: 2,
    slug: "phap-luat-han-che-canh-tranh-nhuong-quyen",
    title: "Pháp luật hạn chế cạnh tranh trong hoạt động nhượng quyền thương mại ở Việt Nam hiện nay",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 3,
    slug: "nguyen-tac-bien-phap-truoc-phap-luat",
    title: "Nguyên tắc biện pháp những trước pháp luật của đối đương sự trong tố tụng dân sự Việt Nam",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 4,
    slug: "che-do-bau-cu-ly-luan-thuc-tien",
    title: "Chế độ bầu cử ở nước ta những vấn đề lý luận và thực tiễn",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=600&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
];

const articles: Article[] = [
  {
    id: 5,
    slug: "48-cach-nhin-dua-luat",
    title: "48 Cách nhìn dùa luật",
    excerpt: "Trong phương pháp sống du thường luật, khi lựa chọn một đồ to luật, việc chọn đồng một việc tiến đền...",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 6,
    slug: "gang-boom-dich-vu-luat",
    title: "\"Gang boom\", trong dịch vụ luật và vấn đề",
    excerpt: "Tháng 3 năm 2021, Mỹ bắt đầu xét nghiệm một việc nhà thuê luật nhà khi...",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 7,
    slug: "tu-duy-logic-phan-tich-van-de-luat",
    title: "Tư duy LOGIC khi phân tích các vấn đề luật về pháp cụ thể",
    excerpt: "Để giúp người dọc được minh truyền trang Luật Sư Sinh như một...",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-amber-500",
  },
  {
    id: 8,
    slug: "bai-luat-tu-duy-logic-trong-phap-luat",
    title: "Bài Luật Tư Duy Logic Trong Pháp Luật",
    excerpt: "Trong quá trình học luật, sinh viên đã được thoảm học các môn khoa học, kỹ năng làm vai đều...",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
];

const bottomArticles: Article[] = [
  {
    id: 9,
    slug: "cach-ren-luyen-tu-duy-logic",
    title: "CÁCH RÈN LUYỆN TƯ DUY LOGIC",
    excerpt: "Chắc rằ ngầy tại duy logic xã hội tuyệt đến lại hứa này còn báo 30 ngày!",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80",
    category: "Tư duy logic",
    categoryColor: "bg-red-500",
  },
  {
    id: 10,
    slug: "tu-duy-logic-phan-bien",
    title: "TƯ DUY LOGIC PHẢN BIỆN",
    excerpt: "Tư duy logic và một đây phản biện - và khái niệm nên một dấu hiệu logic...",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80",
    category: "Tư duy logic",
    categoryColor: "bg-red-500",
  },
];

export default function ELibraryGridSection() {
  return (
    <section className="py-12 lg:py-16 bg-body-bg">
      <div className="container">
        {/* Section Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
          CÁC BÀI VIẾT MỚI NHẤT TỪ LDM
        </h2>

        {/* Featured Articles Grid - Top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Large Featured Article */}
          <div className="lg:col-span-5">
            <Link href={`/e-library/${featuredArticles[0].slug}`} className="group block h-full">
              <div className="relative aspect-[3/4] lg:h-full rounded-lg overflow-hidden">
                <Image
                  src={featuredArticles[0].image}
                  alt={featuredArticles[0].title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`${featuredArticles[0].categoryColor} text-white text-xs px-3 py-1 rounded`}>
                    {featuredArticles[0].category}
                  </span>
                </div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-accent text-sm mb-2">Bất kỳ topic</p>
                  <h3 className="text-white text-lg md:text-xl font-semibold leading-tight group-hover:text-accent transition-colors">
                    {featuredArticles[0].title}
                  </h3>
                  {featuredArticles[0].excerpt && (
                    <p className="text-gray-300 text-sm mt-2 line-clamp-2">
                      {featuredArticles[0].excerpt}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </div>

          {/* Right Side Articles */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuredArticles.slice(1, 4).map((article) => (
              <Link key={article.id} href={`/e-library/${article.slug}`} className="group">
                <div className="relative aspect-video rounded-lg overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`${article.categoryColor} text-white text-xs px-2 py-0.5 rounded`}>
                      {article.category}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-accent text-xs mb-1">Bất kỳ topic</p>
                    <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {articles.map((article) => (
            <Link key={article.id} href={`/e-library/${article.slug}`} className="group">
              <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`${article.categoryColor} text-white text-xs px-2 py-0.5 rounded`}>
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div>
                <p className="text-accent text-xs mb-1">Bất kỳ topic</p>
                <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-2">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="text-gray-400 text-xs line-clamp-2">
                    {article.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Articles - 2 column */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
          {bottomArticles.map((article) => (
            <Link key={article.id} href={`/e-library/${article.slug}`} className="group flex gap-4 bg-primary-bg-light rounded-lg overflow-hidden p-4 hover:bg-primary-bg-lighter transition-colors">
              <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
                {/* Badge */}
                <div className="absolute top-2 left-2">
                  <span className={`${article.categoryColor} text-white text-[10px] px-2 py-0.5 rounded`}>
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-accent text-xs mb-1">Phát triển</p>
                <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-2">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-xs line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center">
          <button className="flex items-center gap-2 text-accent hover:text-accent-light transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Đang tải thêm</span>
          </button>
        </div>
      </div>
    </section>
  );
}
