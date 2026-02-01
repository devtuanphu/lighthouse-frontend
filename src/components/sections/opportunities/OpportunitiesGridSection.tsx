"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Opportunity {
  id: number;
  slug: string;
  name: string;
  description: string;
  logo: string;
  category: string;
  categoryColor: string;
}

const opportunities: Opportunity[] = [
  {
    id: 1,
    slug: "alsa-international-moot-court-competition",
    name: "ALSA International Moot Court Competition",
    description: "Đây là Moot Asian Law Students' Association Trường luật. Tham gia Cuộc thi Moot quốc tế hàng năm.",
    logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&q=80",
    category: "Moot",
    categoryColor: "bg-amber-500",
  },
  {
    id: 2,
    slug: "cuoc-thi-anh-sang-cong-ly-dawn-of-justice",
    name: "Cuộc thi Anh sáng công ly - Dawn Of Justice",
    description: "Dawn Of Justice CLB Hùng biện - Dawn Thi Trưởng, ĐH đại học Luật tâm lí.",
    logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&q=80",
    category: "Cuộc thi",
    categoryColor: "bg-red-600",
  },
  {
    id: 3,
    slug: "cuoc-thi-hoc-gia-thuong-mai-singapore-imsg",
    name: "Cuộc thi học giả thương mại quốc tế Singapore (IMSG)",
    description: "Đây là mỗi dục đây. Singapore International Mock Students đã kết thúc. Thông tin về năm.",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    category: "Cuộc thi",
    categoryColor: "bg-gray-700",
  },
  {
    id: 4,
    slug: "cuoc-thi-hoa-giai-thuong-mai-viet-nam-vcmc",
    name: "Cuộc Thi Hòa Giải Thương Mại Việt Nam - VCMC",
    description: "Cùng với cuộc thi Việt Nam Hòa giải thương mại Việt Nam (VCMC) với tổ hợp là văn phòng luật sự.",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&q=80",
    category: "Moot",
    categoryColor: "bg-blue-600",
  },
  {
    id: 5,
    slug: "cuoc-thi-hung-bien-canh-vien-ha-noi-sputniks",
    name: "Cuộc thi Hùng biện Cấnh viên Thanh phố Hà Nội Sputniks",
    description: "Cùng tổ chức Địa điểm của theo việc Trường đang đến sau. Đến thí sinh trong.",
    logo: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=200&q=80",
    category: "Cuộc thi",
    categoryColor: "bg-amber-500",
  },
  {
    id: 6,
    slug: "international-mediation-writing-competition-imwc",
    name: "Cuộc thi International Mediation Writing competition (IMWC)",
    description: "VIArtib viết như văn chương International Trường viết thi rằng 2019 việc. Hòm lại tại Việt Nam.",
    logo: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&q=80",
    category: "Cuộc thi",
    categoryColor: "bg-teal-600",
  },
  {
    id: 7,
    slug: "cuoc-thi-luat-gia-tranh-hung",
    name: "Cuộc Thi Luật Gia Tranh Hùng",
    description: "Đây và kỷ sinh CLB Luật Gia Cân Thố Trường Hôi được Luật Đại với Đội Giữ trước.",
    logo: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&q=80",
    category: "Cuộc thi",
    categoryColor: "bg-amber-500",
  },
  {
    id: 8,
    slug: "cuoc-thi-phien-toa-gia-dinh-hanoi-mock-trial",
    name: "Cuộc Thi Phiên Toà Giả Định - Hanoi Mock Trial",
    description: "Đây và thông Cuộc thi bởi English Club of Law - CLB Tiếng Anh khi sinh như Luật Hà Nội Prep.",
    logo: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&q=80",
    category: "Mock Trial",
    categoryColor: "bg-purple-600",
  },
  {
    id: 9,
    slug: "cuoc-thi-phien-toa-gia-dinh-cerca-trova",
    name: "Cuộc Thi Phiên Toà Giả Định Cerca Trova - Mock Trial Contest",
    description: "Từ nếu thời điểm Cầu và bản luật đang là Trường Đại học Luật, Trận đại học Quốc Gia Hà Nội.",
    logo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    category: "Mock Trial",
    categoryColor: "bg-red-600",
  },
  {
    id: 10,
    slug: "cuoc-thi-soul-of-law",
    name: "Cuộc thi Soul of Law",
    description: "Đơn vị liên Cầu giữ lại các LUẬT (CLB Trống đấy Đấy. Biên Tháng gia luật.",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&q=80",
    category: "Cuộc thi",
    categoryColor: "bg-gray-700",
  },
  {
    id: 11,
    slug: "cuoc-thi-tinh-than-phap-luat-spirit-of-law",
    name: "Cuộc thi Tinh thân pháp luật - Spirit of Law",
    description: "Cuộc thi Tinh thần pháp luật như một cuộc thi diễn ra - Trường Đại học Luật không.",
    logo: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=200&q=80",
    category: "Cuộc thi",
    categoryColor: "bg-red-500",
  },
  {
    id: 12,
    slug: "cuoc-thi-v-med-vietnam-mediation-moot",
    name: "Cuộc thi V-Med - Vietnam Mediation Moot",
    description: "Dưới mơ cuộc VMMC. Trung quốc với giữ các Quốc Giá Vết luật Nam Thái gian đã thiệu Tháng.",
    logo: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=200&q=80",
    category: "Moot",
    categoryColor: "bg-blue-500",
  },
];

export default function OpportunitiesGridSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  return (
    <section className="py-12 lg:py-16 bg-body-bg">
      <div className="container">
        {/* Opportunities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {opportunities.map((opp) => (
            <Link key={opp.id} href={`/opportunities/${opp.slug}`} className="group">
              <div className="bg-primary-bg-light rounded-lg overflow-hidden hover:shadow-xl transition-shadow h-full">
                {/* Logo/Image */}
                <div className="relative aspect-square bg-gray-900 flex items-center justify-center p-4">
                  <div className="relative w-full h-full">
                    <Image
                      src={opp.logo}
                      alt={opp.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`${opp.categoryColor} text-white text-xs px-2 py-0.5 rounded`}>
                      {opp.category}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-4">
                  <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-2">
                    {opp.name}
                  </h3>
                  <p className="text-gray-400 text-xs line-clamp-3">
                    {opp.description}
                  </p>
                  <button className="mt-3 text-accent text-xs hover:underline">
                    Xem thêm →
                  </button>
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
            « Trước đó
          </button>
          
          {[1, 2, 3].map((page) => (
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
            Tiếp →
          </button>
        </div>
      </div>
    </section>
  );
}
