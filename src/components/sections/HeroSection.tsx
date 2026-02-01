import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen" style={{ clipPath: 'inset(0)' }}>
      {/* Fixed Background Image - only visible within this section due to clip-path */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-linear-to-b from-body-bg/70 via-body-bg/50 to-body-bg z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80')`,
          }}
        />
      </div>

      {/* Scrollable Content */}
      <div className="relative z-20 min-h-screen flex items-center justify-center">
        <div className="container text-center">
          <div className="animate-fade-in-up max-w-3xl mx-auto">
            {/* Logo */}
            <div className="mb-8">
              <Image
                src="/images/logo.png"
                alt="Lighthouse Legal"
                width={150}
                height={150}
                className="w-32 h-32 md:w-40 md:h-40 mx-auto object-contain"
                priority
              />
            </div>

            {/* Tagline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              Dẫn lối pháp lý
              <br />
              <span className="text-accent-light">Vững bước tương lai</span>
            </h1>

            <p className="text-lg md:text-xl text-(--text-secondary) mb-10 max-w-2xl mx-auto leading-relaxed">
              Chúng tôi cam kết đồng hành cùng bạn trên mọi hành trình pháp lý, 
              mang đến giải pháp tối ưu và bảo vệ quyền lợi của bạn.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#services" className="btn-primary text-lg px-8 py-4">
                Khám phá dịch vụ
              </a>
              <a href="#contact" className="btn-secondary text-lg px-8 py-4">
                Liên hệ tư vấn
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <svg
              className="w-6 h-6 text-(--text-muted)"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
