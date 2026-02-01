import Image from "next/image";

export default function OpportunitiesSection() {
  return (
    <section className="py-16 lg:py-24 bg-body-bg relative z-30">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images - Left */}
          <div className="grid grid-cols-2 gap-4 order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80"
                alt="Justice statue"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                alt="Law books"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content - Right */}
          <div className="text-center lg:text-left order-1 lg:order-2">
            <span className="text-gray-400 text-sm uppercase tracking-wider">
              Cơ hội phát triển
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-6"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              với các <span className="text-accent-light">cuộc thi, học bổng</span>
              <br />
              dành riêng cho sinh viên luật
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8">
              LDM cung cấp các thông tin liên quan các cuộc thi về luật, các học
              bổng ngành luật mà các sinh viên, người hành nghề luật có thể tham
              gia hoặc ứng tuyển nhằm nâng cao kỹ năng cho sinh viên, giúp các
              đối tượng trong ngành luật có cơ hội tiếp cận các cơ hội về nghề
              nghiệp, học thuật trong cũng như sau đại học.
            </p>
            <a
              href="#"
              className="inline-block px-8 py-3 bg-accent-light text-white font-semibold rounded-lg hover:bg-accent transition-colors duration-300"
            >
              TÌM HIỂU THÊM
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
