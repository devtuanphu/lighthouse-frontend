import Image from "next/image";

export default function LawyersHeroSection() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden pt-28 lg:pt-32">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
          alt="Classical Law Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-2xl">
          {/* Logo Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">LDM</span>
            </div>
            <span className="text-accent-light text-sm font-medium">Học viện Pháp lý</span>
          </div>

          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            HỌC LUẬT TRỰC TUYẾN DỄ DÀNG - NHANH CHÓNG DẪN ĐẦU CÙNG{" "}
            <span className="text-accent">CHUYÊN GIA</span>
          </h1>

          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Nền tảng học luật trực tuyến hàng đầu Việt Nam với đội ngũ giảng viên 
            là các luật sư, chuyên gia pháp lý giàu kinh nghiệm.
          </p>

          <div className="flex flex-wrap gap-4">
            <a 
              href="#courses" 
              className="btn-primary inline-flex items-center gap-2"
            >
              KHÁM PHÁ KHÓA HỌC
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a 
              href="#about" 
              className="btn-secondary inline-flex items-center gap-2"
            >
              TÌM HIỂU THÊM
            </a>
          </div>

          {/* Stats Preview */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/20">
            <div>
              <p className="text-3xl font-bold text-accent">12+</p>
              <p className="text-gray-400 text-sm">Khóa học</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">20+</p>
              <p className="text-gray-400 text-sm">Giảng viên</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent">500+</p>
              <p className="text-gray-400 text-sm">Học viên</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
