export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden z-30 bg-body-bg">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-bg)] via-[var(--primary-bg)]/90 to-[var(--primary-bg)]/70 z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container">
        <div className="max-w-3xl">
          <span className="text-[var(--accent-light)] font-medium uppercase tracking-wider text-sm">
            Sẵn sàng bắt đầu?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mt-4 mb-6 leading-tight" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            Hãy để chúng tôi đồng hành cùng bạn trên hành trình pháp lý
          </h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 leading-relaxed">
            Liên hệ ngay với đội ngũ luật sư chuyên nghiệp của Lighthouse Legal 
            để được tư vấn miễn phí và tìm ra giải pháp tốt nhất cho vấn đề của bạn.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:0123456789" className="btn-primary text-lg px-8 py-4">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Gọi ngay: 0123 456 789
            </a>
            <a href="#contact" className="btn-secondary text-lg px-8 py-4">
              Gửi yêu cầu tư vấn
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap gap-8 items-center">
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <svg className="w-5 h-5 text-[var(--accent-light)]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Tư vấn miễn phí</span>
            </div>
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <svg className="w-5 h-5 text-[var(--accent-light)]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Phản hồi trong 24h</span>
            </div>
            <div className="flex items-center gap-2 text-[var(--text-muted)]">
              <svg className="w-5 h-5 text-[var(--accent-light)]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-sm">Bảo mật thông tin</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
