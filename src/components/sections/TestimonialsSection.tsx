"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    id: 1,
    name: "TS. LS. Đặng Xuân Hợp",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    content:
      "LDM, trong 3 năm hoạt động, đã xây dựng thành công một cộng đồng là nơi gắn kết những \"tâm hồn\" đam mê pháp lý, cùng chia sẻ và hỗ trợ nhau trên con đường học tập và phát triển nghề nghiệp, qua đó, góp phần vào việc phát triển ngành luật nói chung tại Việt Nam ngày một lớn mạnh.",
  },
  {
    id: 2,
    name: "TS. LS. Lê Nết",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    content:
      "Anh thấy các bạn rất có nhiệt huyết và làm việc rất có phương pháp, cách nói chuyện vô cùng duyên dáng và dễ thương lôi cuốn. Chúc cho LDM Ngày càng thành công và đóng góp nhiều cho sự phát triển của ngành luật và không riêng gì ngành luật.",
  },
  {
    id: 3,
    name: "TS. LS. Nguyễn Văn A",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    content:
      "LDM đã tạo ra một nền tảng tuyệt vời để các sinh viên luật có thể học hỏi và phát triển. Tôi rất ấn tượng với sự chuyên nghiệp và tâm huyết của đội ngũ.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-body-bg relative z-30">
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Mọi người nói gì <span className="text-accent-light">về LDM</span>
          </h2>
        </div>

        {/* Testimonials Swiper */}
        <div className="max-w-5xl mx-auto">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={40}
            slidesPerView={1}
            pagination={{
              clickable: true,
              el: ".testimonials-pagination",
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="text-center px-4">
                  {/* Avatar */}
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover rounded-full border-4 border-accent-light/30"
                    />
                  </div>

                  {/* Content */}
                  <p className="text-gray-300 leading-relaxed mb-6 text-sm lg:text-base">
                    {testimonial.content}
                  </p>

                  {/* Name */}
                  <p className="font-bold text-white">{testimonial.name}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination Dots */}
          <div className="testimonials-pagination flex justify-center gap-2 mt-10" />
        </div>
      </div>

      {/* Custom styles for pagination */}
      <style jsx global>{`
        .testimonials-pagination .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: rgba(255, 255, 255, 0.3);
          opacity: 1;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        .testimonials-pagination .swiper-pagination-bullet-active {
          background: var(--accent-light);
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}
