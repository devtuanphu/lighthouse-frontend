"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const documents = [
  {
    id: 1,
    slug: "48-nguyen-tac-chuan-cua-quyen-luc",
    title: "48 Nguyên Tắc Chuẩn Của Quyền Lực",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
    category: "Luật kinh tế",
    readMore: true,
    color: "bg-red-600"
  },
  {
    id: 2,
    slug: "an-le-viet-nam-tap-1",
    title: "Án Lệ Việt Nam - Phân tích và luận giải",
    subtitle: "Tập 1: Từ Án lệ số 1 đến Án lệ số 43",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
    category: "Án lệ",
    readMore: true,
    color: "bg-amber-100"
  },
  {
    id: 3,
    slug: "an-le-viet-nam-tap-2",
    title: "Án Lệ Việt Nam - Phân tích và Luận giải",
    subtitle: "Tập 2: Từ Án lệ số 44 đến Án lệ số 70",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    category: "Án lệ",
    readMore: true,
    color: "bg-amber-100"
  },
  {
    id: 4,
    slug: "ban-ve-quoc-hoi-va-nhung-thach-thuc",
    title: "Bàn Về Quốc Hội và những thách thức của khái niệm",
    image: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=400&q=80",
    category: "Luật hiến pháp",
    readMore: true,
    color: "bg-white"
  },
  {
    id: 5,
    slug: "ban-ve-tinh-than-phap-luat",
    title: "Bàn Về Tinh Thần Pháp Luật",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80",
    category: "Triết học pháp luật",
    readMore: true,
    color: "bg-gray-200"
  },
  {
    id: 6,
    slug: "binh-luan-an-cac-tranh-chap-dien-hinh",
    title: "Bình luận án - Các tranh chấp điển hình",
    subtitle: "Trong quản lý, điều hành công ty",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
    category: "Luật doanh nghiệp",
    readMore: true,
    color: "bg-blue-100"
  },
  {
    id: 7,
    slug: "binh-luan-an-hinh-su",
    title: "Bình luận án hình sự, có nhiều quan điểm khác nhau",
    image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=400&q=80",
    category: "Luật hình sự",
    readMore: true,
    color: "bg-red-100"
  },
  {
    id: 8,
    slug: "binh-luan-bo-luat-hinh-su-2015-chuong-14",
    title: "Bình luận bộ luật hình sự năm 2015",
    subtitle: "Phần các tội phạm - Chương 14",
    image: "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=400&q=80",
    category: "Luật hình sự",
    readMore: true,
    color: "bg-red-200"
  },
  {
    id: 9,
    slug: "binh-luat-bo-luat-to-tung-dan-su",
    title: "Bình luật bộ luật tố tụng dân sự",
    subtitle: "Luật trọng tài thương mại và thực tiễn xét xử",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=400&q=80",
    category: "Luật dân sự",
    readMore: true,
    color: "bg-blue-200"
  },
  {
    id: 10,
    slug: "binh-luan-khoa-hoc-bo-luat-dan-su-2015",
    title: "Bình luận Khoa học bộ luật dân sự 2015",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80",
    category: "Luật dân sự",
    readMore: true,
    color: "bg-orange-100"
  }
];

export default function DocumentsGridSection() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 9;

  return (
    <section className="py-16 lg:py-20 bg-primary-bg">
      <div className="container">
        {/* Documents Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {documents.map((doc) => (
            <Link key={doc.id} href={`/documents/${doc.slug}`} className="group cursor-pointer">
              {/* Book Cover */}
              <div className={`relative aspect-3/4 rounded-lg overflow-hidden shadow-lg group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-300 ${doc.color}`}>
                <div className="absolute inset-0 p-4 flex flex-col justify-center items-center text-center">
                  <div className="absolute inset-0 opacity-30">
                    <Image
                      src={doc.image}
                      alt={doc.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-sm font-bold text-gray-800 leading-tight mb-2 line-clamp-4">
                      {doc.title}
                    </h3>
                    {doc.subtitle && (
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {doc.subtitle}
                      </p>
                    )}
                  </div>
                </div>
                {/* Book spine effect */}
                <div className="absolute left-0 inset-y-0 w-2 bg-linear-to-r from-black/20 to-transparent" />
              </div>

              {/* Book Info */}
              <div className="mt-3">
                <h4 className="text-white text-sm font-medium line-clamp-2 group-hover:text-accent transition-colors">
                  {doc.title}
                </h4>
                <p className="text-accent text-xs mt-1 hover:underline">
                  Đọc thêm →
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mt-12">
          <button 
            className="px-4 py-2 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            « Previous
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
            Next »
          </button>
        </div>
      </div>
    </section>
  );
}
