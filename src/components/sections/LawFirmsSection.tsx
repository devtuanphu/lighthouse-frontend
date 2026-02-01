import Image from "next/image";

export default function LawFirmsSection() {
  return (
    <section className="py-16 lg:py-24 bg-body-bg relative z-30">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content - Left */}
          <div className="text-center lg:text-left">
            <span className="text-gray-400 text-sm uppercase tracking-wider">
              Tìm hiểu về
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              các <span className="text-accent-light">Tổ chức và Law Firm</span>{" "}
              nổi tiếng tại Việt Nam
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              LDM giới thiệu các Câu lạc bộ, Tổ chức và Law Firm nổi tiếng tại
              Việt Nam để giúp các bạn sinh viên Luật mới bước chân vào trường
              luật có những thông tin hữu ích về các Câu lạc bộ, Tổ chức và Law
              Firm mà các bạn sinh viên có mong muốn tham gia và tìm hiểu.
            </p>
            <a
              href="#"
              className="inline-block px-8 py-3 bg-accent-light text-white font-semibold rounded-lg hover:bg-accent transition-colors duration-300"
            >
              TÌM HIỂU THÊM
            </a>
          </div>

          {/* Images - Right */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80"
                alt="Law library"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=600&q=80"
                alt="Law building"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
