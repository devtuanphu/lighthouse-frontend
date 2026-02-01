"use client";

import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="bg-body-bg relative z-30">
      {/* Part 1: Đôi lời về LDM */}
      <div className="py-16 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Images - Left */}
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                  alt="Tượng công lý"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80"
                  alt="Sách pháp luật"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content - Right */}
            <div>
              <span className="text-gray-400 text-sm uppercase tracking-wider">
                Chào mừng đến với LDM
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                Đôi lời về{" "}
                <span className="text-accent">LDM</span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  LDM được thành lập vào tháng 06 năm 2021 bởi một nhóm bạn trẻ mang trong 
                  mình khát vọng cống hiến cho công cuộc giáo dục pháp lý của nước nhà. Với 
                  phương châm &ldquo;Cuộc hành trình vĩ đại nào cũng bắt đầu từ những bước chân 
                  nhỏ nhất&rdquo;, LDM nỗ lực từng ngày để trở thành người dẫn đường và đồng hành 
                  cùng các thế hệ sinh viên theo đuổi đam mê với nghề Luật ở Việt Nam.
                </p>
              </div>

              <a href="#services" className="btn-primary mt-8 inline-flex">
                Tìm hiểu thêm
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Hội thảo và sự kiện */}
      <div className="py-16 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content - Left */}
            <div className="order-2 lg:order-1">
              <span className="text-gray-400 text-sm uppercase tracking-wider">
                Hội thảo và sự kiện
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-2" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                <span className="text-accent">Tầm nhìn - Sứ mệnh</span>
              </h2>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-accent" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                Giá trị cốt lõi
              </h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  LDM tổ chức các buổi chia sẻ bổ ích về các vấn đề xoay quanh ngành luật, 
                  nghề luật với sự tham gia của các diễn giả là các luật sư hàng đầu Việt Nam, 
                  các giảng viên luật có uy tín tại các trường đào tạo luật hàng đầu Việt Nam, từ 
                  đó, các kiến thức, kinh nghiệm thực tiễn, gần gũi được truyền tải một cách hiệu 
                  quả
                </p>
              </div>

              <a href="#events" className="btn-primary mt-8 inline-flex">
                Tìm hiểu thêm
              </a>
            </div>

            {/* Video/Image - Right */}
            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-900">
                <Image
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80"
                  alt="Legal English Seminar"
                  fill
                  className="object-cover"
                />
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <button className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                    <svg className="w-8 h-8 md:w-10 md:h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
                {/* Text overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-xs uppercase tracking-wider mb-1">Seminar</div>
                  <h4 className="text-xl md:text-2xl font-bold">LEGAL ENGLISH</h4>
                  <p className="text-sm text-gray-300">MAKE A DIFFERENCE</p>
                  <p className="text-xs text-accent mt-1">ON THE JOB MARKET</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
