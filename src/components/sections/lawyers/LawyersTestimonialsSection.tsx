"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "Nguyễn Văn An",
    role: "Sinh viên Luật năm 4",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    content: "Khóa học của LDM đã giúp tôi có được kiến thức thực tế mà trường đại học không dạy. Các thầy cô rất tận tâm và nhiệt tình."
  },
  {
    id: 2,
    name: "Trần Thị Bích",
    role: "Luật sư tập sự",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    content: "Sau khi học xong khóa kỹ năng hành luật, tôi tự tin hơn rất nhiều khi tư vấn cho khách hàng. Chất lượng đào tạo thực sự tuyệt vời."
  },
  {
    id: 3,
    name: "Lê Hoàng Nam",
    role: "Chuyên viên pháp lý",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    content: "Đội ngũ giảng viên chuyên nghiệp, nội dung cập nhật. Tôi đã áp dụng được ngay kiến thức vào công việc hàng ngày."
  }
];

export default function LawyersTestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            HỌC VIÊN NÓI VỀ <span className="text-accent">CHÚNG TÔI</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={40}
            slidesPerView={1}
            pagination={{
              clickable: true,
              el: ".lawyers-testimonials-pagination"
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false
            }}
            breakpoints={{
              768: {
                slidesPerView: 2
              }
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-gray-50 rounded-2xl p-8">
                  {/* Quote Icon */}
                  <div className="text-accent text-4xl mb-4">"</div>
                  
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {testimonial.content}
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="lawyers-testimonials-pagination flex justify-center gap-2 mt-8" />
        </div>
      </div>

      {/* Custom Pagination Styles */}
      <style jsx global>{`
        .lawyers-testimonials-pagination .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #e5e7eb;
          opacity: 1;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .lawyers-testimonials-pagination .swiper-pagination-bullet-active {
          background: var(--accent);
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}
