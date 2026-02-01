"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
}

const members: TeamMember[] = [
  {
    id: 1,
    name: "Nguyễn Công Duy Anh",
    role: "Trưởng ban Học vụ/giáo sư tập",
    description: "Là sinh viên K68 Trường Đại học Luật Hà Nội. Duy Anh đúc chú hái nghiệm lần tham học. Với rằng ngội, chính giá trái nhất vô Trường học, webinan và việt Nam, internship trước Internship. Cùng với thêm giống đã LDM và tháng 1/2024 với vai trò CV Trưởng ban học vụng/giáo sự.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    id: 2,
    name: "Đỗ Anh Quân",
    role: "Cộng tác viên",
    description: "Đỗ Anh Quân là sinh viên K68 Trường Đại học Luật Hà Nội. Nhưng Hùng than học ngành luật kinh tế tổ chức công suy. Bản sinh việc học thái thương, quan đến thành từ hai bổ cùng những tiếng Nhân Anh MOS. Moola Thêi và thực Điệng, họtm nguyện. Quán thực giản các LDM tháng 8/2024 và và trợ ời CTV New Content.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
  },
  {
    id: 3,
    name: "Trần Minh Hoàng",
    role: "Content Creator",
    description: "Trần Minh Hoàng là sinh viên năm 3 Đại học Luật Hà Nội. Với niềm đam mê viết lách và sáng tạo nội dung, Hoàng đã tham gia vào nhiều dự án truyền thông pháp lý và đóng góp tích cực cho cộng đồng sinh viên luật.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80",
  },
  {
    id: 4,
    name: "Nguyễn Thị Mai",
    role: "Trưởng ban Truyền thông",
    description: "Nguyễn Thị Mai là sinh viên năm 4 chuyên ngành Luật Quốc tế tại Đại học Luật Hà Nội. Mai có kinh nghiệm phong phú trong việc tổ chức sự kiện và truyền thông cho các tổ chức sinh viên.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80",
  },
  {
    id: 5,
    name: "Lê Văn Tùng",
    role: "Cộng tác viên",
    description: "Lê Văn Tùng là sinh viên K67 Trường Đại học Luật TP.HCM. Tùng tham gia LDM với vai trò cộng tác viên nội dung, đóng góp các bài viết về pháp luật thương mại và doanh nghiệp.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
  {
    id: 6,
    name: "Phạm Thị Hồng Nhung",
    role: "Thiết kế đồ họa",
    description: "Phạm Thị Hồng Nhung là sinh viên năm 2 tại Đại học Mỹ thuật Công nghiệp. Nhung tham gia LDM với vai trò thiết kế đồ họa, đảm nhiệm các ấn phẩm truyền thông và hình ảnh cho tổ chức.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80",
  },
  {
    id: 7,
    name: "Vũ Đức Minh",
    role: "Phụ trách kỹ thuật",
    description: "Vũ Đức Minh là sinh viên năm 3 Đại học Bách Khoa Hà Nội. Minh tham gia LDM với vai trò phụ trách kỹ thuật, hỗ trợ xây dựng và duy trì các nền tảng công nghệ của tổ chức.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&q=80",
  },
  {
    id: 8,
    name: "Nguyễn Thanh Hà",
    role: "Cộng tác viên",
    description: "Nguyễn Thanh Hà là sinh viên K68 Học viện Ngoại giao. Hà tham gia LDM với vai trò cộng tác viên, đóng góp các bài viết về luật quốc tế và quan hệ ngoại giao.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80",
  },
];

export default function AboutMembersSection() {
  return (
    <section className="py-16 bg-body-bg">
      <div className="container">
        {/* Section Title */}
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm mb-2">Giới thiệu</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            <span style={{ fontFamily: 'var(--font-playfair), serif' }}>Các thành viên khác </span>
            <span className="text-accent" style={{ fontFamily: 'var(--font-playfair), serif' }}>của</span>
            <br />
            <span className="text-accent" style={{ fontFamily: 'var(--font-playfair), serif' }}>LDM</span>
          </h2>
        </div>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 2,
              },
            }}
            className="pb-4"
          >
            {members.map((member) => (
              <SwiperSlide key={member.id}>
                <div className="flex gap-4 p-4">
                  {/* Avatar */}
                  <div className="shrink-0">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-gray-700">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <p className="text-gray-400 text-xs mb-2 leading-relaxed line-clamp-4">
                      {member.description}
                    </p>
                    <p className="text-accent text-sm font-medium">
                      {member.name}
                    </p>
                    <p className="text-gray-500 text-xs">
                      - {member.role}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-primary-bg-light border border-gray-700 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors hidden md:flex">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-primary-bg-light border border-gray-700 flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent transition-colors hidden md:flex">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
