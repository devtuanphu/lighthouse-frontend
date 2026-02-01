"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Organization {
  id: number;
  slug: string;
  name: string;
  shortName?: string;
  description: string;
  logo: string;
  category: string;
  categoryColor: string;
}

const organizations: Organization[] = [
  {
    id: 1,
    slug: "alsa-vietnam",
    name: "ALSA Vietnam",
    shortName: "ALSA",
    description: "Hiệp hội Sinh viên Luật ASEAN (ALSA) - là tổ chức phi lợi nhuận lớn nhất tại Đông Nam Á liên kết các sinh viên đam mê pháp luật.",
    logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-amber-500",
  },
  {
    id: 2,
    slug: "asia-counsel",
    name: "Asia Counsel",
    description: "Asia Counsel là Asia Counsel Asia Counsel Việt Nam là công ty luật ở Việt Nam với văn phòng tại Hà Nội và TP HCM.",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&q=80",
    category: "Công ty",
    categoryColor: "bg-red-500",
  },
  {
    id: 3,
    slug: "baker-mckenzie-vietnam",
    name: "Baker McKenzie Vietnam",
    description: "Baker McKenzie Vietnam là công ty luật hàng đầu thế giới, Việt Nam với hơn thập kỷ hoạt động tại thị trường Việt Nam.",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    category: "Công ty",
    categoryColor: "bg-gray-700",
  },
  {
    id: 4,
    slug: "ban-ho-tro-sinh-vien-thanh-hoa",
    name: "Ban Hỗ trợ sinh viên Thanh Hoá Trường Đại học Luật HN",
    description: "Ban Hỗ trợ sinh viên Thanh Hoá là Câu lạc bộ thuộc Đại học Luật, Đại học Quốc gia Hà Nội.",
    logo: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-amber-500",
  },
  {
    id: 5,
    slug: "clb-dien-an-dai-hoc-luat-hn",
    name: "Câu lạc bộ Diễn án Trường Đại học Luật - Đại học Quốc gia Hà Nội",
    description: "Câu lạc bộ Diễn án Trường Đại học Luật - Đại học Quốc gia Hà Nội là CLB hỗ trợ sinh viên.",
    logo: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-red-600",
  },
  {
    id: 6,
    slug: "clb-luat-gia-tre-hlsa",
    name: "Câu lạc bộ Luật gia trẻ HLSA",
    description: "Câu lạc bộ Nghiên Trường Đại học Luật ĐH Viên - HLSA. Câu lạc bộ được thành lập gồm 600c Câu lạc bộ giúp.",
    logo: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-amber-500",
  },
  {
    id: 7,
    slug: "clb-ly-luan-dai-hoc-luat-ha-noi",
    name: "Câu lạc bộ Lý luận Hỗ Trường Đại học Luật Hà Nội",
    description: "Hội thi phương thức bào Công Minh là hội thi với Tòa Án lâu năm Việt Nam.",
    logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-amber-500",
  },
  {
    id: 8,
    slug: "clb-mc-dai-hoc-luat-ha-noi",
    name: "Câu lạc bộ MC Trường Đại học Luật Hà Nội (HUC)",
    description: "Câu lạc bộ MC Trường ĐH Luật Hà Nội (MC) là một trong những câu lạc bộ hoạt động lâu năm.",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-gray-700",
  },
  {
    id: 9,
    slug: "clb-quan-su-thanh-nien-dai-hoc-luat-hcm",
    name: "Câu lạc bộ Quân Sự Thanh niên - Đoàn Trường ĐH Luật TP.HCM (MYC)",
    description: "Câu lạc bộ Quân Sự Thanh niên - Đầu lực công ty ĐH Luật TP.HCM là câu lạc bộ hoạt động xã hội.",
    logo: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-red-600",
  },
  {
    id: 10,
    slug: "clb-tieng-anh-chuyen-nganh-luat",
    name: "Câu lạc bộ Tiếng Anh chuyên ngành Luật - English Club of FGL",
    description: "Đây là CLB tiếng Trường Đại học Luật Việt Nam việc nên Đại học chuyên ngành tiếng Anh.",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-amber-500",
  },
  {
    id: 11,
    slug: "clb-nha-sang-kien-tre-hlu-ceo",
    name: "Câu lạc bộ nhà sáng kiến trẻ HLU - C.E.O",
    description: "Câu lạc bộ Nhà Trường Đại học Luật Hà Nội trở một và Câu Lạc Bộ thuộc Đại học Luật Hà Nội.",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-amber-500",
  },
  {
    id: 12,
    slug: "clb-tranh-luan-vietlaw",
    name: "Câu lạc bộ Tranh luận Vietlaw",
    description: "Đây là Câu Lạc Bộ Tranh luận của các Đại học Luật lớn tại Việt Nam.",
    logo: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=200&q=80",
    category: "CLB",
    categoryColor: "bg-blue-600",
  },
];

export default function ConnectGridSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 6;

  return (
    <section className="py-12 lg:py-16 bg-body-bg">
      <div className="container">
        {/* Organizations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {organizations.map((org) => (
            <Link key={org.id} href={`/connect/${org.slug}`} className="group">
              <div className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Logo/Image */}
                <div className="relative aspect-square bg-gray-100 flex items-center justify-center p-6">
                  <div className="relative w-full h-full">
                    <Image
                      src={org.logo}
                      alt={org.name}
                      fill
                      className="object-contain p-4"
                    />
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`${org.categoryColor} text-white text-xs px-2 py-0.5 rounded`}>
                      {org.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-4 bg-primary-bg-light">
                  <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-2">
                    {org.name}
                  </h3>
                  <p className="text-gray-400 text-xs line-clamp-3">
                    {org.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2">
          <button 
            className="px-4 py-2 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>
          
          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-lg font-medium transition-all ${
                currentPage === page
                  ? "bg-accent text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {page}
            </button>
          ))}
          
          <span className="text-gray-500 px-2">...</span>
          
          <button
            onClick={() => setCurrentPage(totalPages)}
            className={`w-10 h-10 rounded-lg font-medium transition-all ${
              currentPage === totalPages
                ? "bg-accent text-white"
                : "text-gray-400 hover:text-white hover:bg-white/10"
            }`}
          >
            {totalPages}
          </button>
          
          <button 
            className="px-4 py-2 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
