"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const books = [
  {
    id: 1,
    title: "Phương pháp Hùng biện",
    author: "TS. Luật sư Dương",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    color: "#2a5a4a",
  },
  {
    id: 2,
    title: "Giải quyết tranh chấp Kinh doanh, Thương mại",
    author: "Nhiều tác giả",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
    color: "#1a3a5a",
  },
  {
    id: 3,
    title: "Giải quyết Vụ án Hình sự",
    author: "TS. Nguyễn Quang Hiền",
    cover: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
    color: "#4a3a2a",
  },
  {
    id: 4,
    title: "Bình luận Bộ Luật Hình sự 2015",
    author: "Các tác giả",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    color: "#5a4a3a",
  },
  {
    id: 5,
    title: "Luật Dân sự Việt Nam",
    author: "TS. Pháp luật",
    cover: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80",
    color: "#3a4a5a",
  },
];

export default function BookshelfSection() {
  return (
    <section className="py-16 lg:py-24 bg-body-bg relative z-30">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-gray-400 text-sm uppercase tracking-wider">
            LDM Bookshelf
          </span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Những <span className="text-accent-light">Cuốn sách hay</span> cho
            sinh viên luật
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
            LDM tìm hiểu và giới thiệu các cuốn sách về luật, sách kỹ năng, các
            cuốn sách có liên quan khác để giúp các sinh viên luật có những lựa
            chọn phù hợp, nghiên cứu một cách hiệu quả, để đến các bạn sinh viên
            có cơ hội tiếp thu các tri thức một cách dễ dàng.
          </p>
        </div>

        {/* Swiper with Navigation */}
        <div className="relative mt-8 md:mt-12">
          {/* Navigation Buttons - Hidden on very small mobile, show from sm */}
          <button
            className="bookshelf-prev hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-4 lg:-translate-x-12 z-10 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 items-center justify-center transition-all duration-300"
            aria-label="Previous"
          >
            <svg
              className="w-5 h-5 lg:w-6 lg:h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            className="bookshelf-next hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-4 lg:translate-x-12 z-10 w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 items-center justify-center transition-all duration-300"
            aria-label="Next"
          >
            <svg
              className="w-5 h-5 lg:w-6 lg:h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            spaceBetween={16}
            slidesPerView={1.2}
            centeredSlides={false}
            navigation={{
              prevEl: ".bookshelf-prev",
              nextEl: ".bookshelf-next",
            }}
            pagination={{
              clickable: true,
              el: ".bookshelf-pagination",
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.5,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
          >
            {books.map((book) => (
              <SwiperSlide key={book.id}>
                <div className="group cursor-pointer">
                  <div
                    className="relative aspect-3/4 rounded-lg overflow-hidden shadow-lg transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: book.color }}
                  >
                    <Image
                      src={book.cover}
                      alt={book.title}
                      fill
                      className="object-cover opacity-80"
                    />
                    {/* Book overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Book info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="font-bold text-lg leading-tight mb-1">
                        {book.title}
                      </h3>
                      <p className="text-sm text-gray-300">{book.author}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination Dots - Below carousel */}
          <div className="bookshelf-pagination flex justify-center gap-2 mt-8" />
        </div>
      </div>

      {/* Custom styles for pagination */}
      <style jsx global>{`
        .bookshelf-pagination .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: rgba(255, 255, 255, 0.3);
          opacity: 1;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .bookshelf-pagination .swiper-pagination-bullet-active {
          background: var(--accent-light);
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}
