import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    id: 1,
    title: "Những điều cần biết khi thành lập công ty năm 2025",
    excerpt: "Hướng dẫn chi tiết các thủ tục và quy định mới nhất về thành lập doanh nghiệp.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    date: "15/01/2025",
    category: "Doanh nghiệp",
  },
  {
    id: 2,
    title: "Quy định mới về đăng ký nhãn hiệu quốc tế",
    excerpt: "Cập nhật các thay đổi quan trọng trong luật sở hữu trí tuệ năm 2025.",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&q=80",
    date: "10/01/2025",
    category: "Sở hữu trí tuệ",
  },
  {
    id: 3,
    title: "Hướng dẫn giải quyết tranh chấp đất đai",
    excerpt: "Các bước cơ bản và lưu ý quan trọng khi xử lý tranh chấp bất động sản.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=80",
    date: "05/01/2025",
    category: "Bất động sản",
  },
];

export default function ArticlesSection() {
  return (
    <section id="articles" className="section bg-body-bg relative z-30">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span className="text-[var(--accent-light)] font-medium uppercase tracking-wider text-sm">
              Tin tức & Bài viết
            </span>
            <h2 className="section-title mt-2" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              Cập nhật pháp luật
            </h2>
          </div>
          <Link
            href="/bai-viet"
            className="btn-secondary mt-4 md:mt-0"
          >
            Xem tất cả
          </Link>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article key={article.id} className="card group cursor-pointer">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[var(--accent)] text-white text-xs font-medium px-3 py-1 rounded-full">
                  {article.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-[var(--text-muted)] text-xs">
                  {article.date}
                </span>
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-2 mb-3 group-hover:text-[var(--accent-light)] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center text-[var(--accent-light)] text-sm font-medium group-hover:gap-2 transition-all">
                  Đọc thêm
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
