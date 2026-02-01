"use client";

import Image from "next/image";
import Link from "next/link";

interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt?: string;
  image: string;
  category: string;
  categoryColor: string;
  size?: "large" | "medium" | "small";
}

const featuredArticles: Article[] = [
  {
    id: 1,
    slug: "nguoi-theo-hoc-luat-nghiem-cuu-the-nao",
    title: "Người theo học luật nghiêm cứu thế nào?",
    excerpt: "Kỳ 1: Những khoản cải 1 chí tiết/1 mình...",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
    size: "large"
  },
  {
    id: 2,
    slug: "cach-minh-chuan-bi-bai-truoc-khi-di-hoc",
    title: "Cách mình chuẩn bị bài trước khi đi học trên lọp từ một người có thành tích học tập tốt!",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
    size: "medium"
  },
  {
    id: 3,
    slug: "luc-sinh-vien-luat-nen-chuan-bi",
    title: "Lúc sinh viên luật nên chuẩn bị trước khi đến bao giờ bạn biết với quyết định của mình?",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=600&q=80",
    category: "Luật sư chia sẻ kinh nghiệm",
    categoryColor: "bg-amber-500",
  },
  {
    id: 4,
    slug: "66-cach-minh-doc-luat",
    title: "66 Cách mình đọc luật",
    excerpt: "",
    image: "https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=600&q=80",
    category: "66 Cách đọc",
    categoryColor: "bg-amber-500",
  },
];

const articles: Article[] = [
  {
    id: 5,
    slug: "ngu-ly-hoc-luat-nghiem-cuu",
    title: "Ngữ lý học luật nghiêm cứu thế nào?",
    excerpt: "Kỳ 1: phương pháp của tác giả, Ngữ pháp luật khi viễn...",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 6,
    slug: "cach-chuan-bi-bai-truoc-khi-di-hoc-2",
    title: "Cách mình chuẩn bị bài trước khi đi học trên lớp tư một người có thành tích học tập",
    excerpt: "Chuẩn bị sơ đồ Đọc sách từ trước khi đến lớp dạy thực và...",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 7,
    slug: "tai-sao-hoc-luat",
    title: "Tại sao học luật!? Có bao giờ bạn từ hỏi và giải đáp?",
    excerpt: "Bài viết \"Tại sao\" là một bài viết được...",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 8,
    slug: "khi-bo-hoc-dai-hoc-luat",
    title: "Khi bỏ học đại học luật",
    excerpt: "Tui nghĩ rằng rất nhiều bạn sinh viên đã và đang trước mắt có thể...",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 9,
    slug: "gang-boom-dich-vu-luat-van-de",
    title: "Từ \"Gang boom\", trong dịch vụ luật và vấn đề của nó sử dụng!?",
    excerpt: "Cụm từ \"Gang Boom\" có thể hiểu là một cái gì đấy thật sự mơ hồ như...",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 10,
    slug: "tu-duy-logic-phan-tich-van-de",
    title: "Tư duy Logic khi phân tích các vấn đề luật cụ thể và tên sao vấn ra đó!",
    excerpt: "Phương pháp khi tiếp cận với một vấn đề luật (toán, pháp...)...",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80",
    category: "Tư duy logic",
    categoryColor: "bg-amber-500",
  },
];

const bottomArticles: Article[] = [
  {
    id: 11,
    slug: "bai-luat-tu-duy-logic-phap-luat",
    title: "Bài Luật Tư Duy Logic Trong Pháp Luật",
    excerpt: "Trong quá trình học luật, sinh viên đã được chạm đến các...",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=400&q=80",
    category: "03 loại Tư duy logic",
    categoryColor: "bg-accent",
  },
  {
    id: 12,
    slug: "cach-ren-luyen-tu-duy-logic-2",
    title: "CÁCH RÈN LUYỆN TƯ DUY LOGIC",
    excerpt: "Dù chả năng tư duy logic là khá nổi tiếng - chỉ vì bạn quan tự đó vẫn...",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80",
    category: "Cách rèn luyện",
    categoryColor: "bg-red-500",
  },
  {
    id: 13,
    slug: "tu-duy-logic-phan-bien",
    title: "TƯ DUY LOGIC & PHẢN BIỆN",
    excerpt: "Tư duy logic và một dạy phản biện - và khái niệm nền tảng...",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    category: "Tư duy logic",
    categoryColor: "bg-red-500",
  },
];

const moreArticles: Article[] = [
  {
    id: 14,
    slug: "doi-la-mat-sinh-vien-luat-can-biet",
    title: "Đời là mật sinh viên luật cần biết trước và đại thời nào? Những kinh nghiệm cho bạn sắc bao giờ hạnh phúc đi lên học!",
    excerpt: "Các thầy một vài bài viết",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 15,
    slug: "duc-truyen-dorian-gray",
    title: "Đức Truyện của Dorian Gray - Đẹp tới không",
    excerpt: "Điều đẹp luật nhìn như một cuốn sách vẻ đầu là xấu như...",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
  {
    id: 16,
    slug: "minh-tiec-dung-tu-ky-vi-phien-apple",
    title: "Minh tiếc dụng từ kỳ vì phiên của Apple hơi tốc độ kẻ hàng tiếng kẻ hơn 20%",
    excerpt: "Đây Minh tiếc dụng từ như nhiều người của bạn...",
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80",
    category: "Bất kỳ topic",
    categoryColor: "bg-accent",
  },
];

export default function BeyondBarBooksGridSection() {
  return (
    <section className="py-12 lg:py-16 bg-body-bg">
      <div className="container">
        {/* Featured Articles Grid - Top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-8">
          {/* Large Featured Article */}
          <div className="lg:col-span-4 lg:row-span-2">
            <Link href={`/beyond-bar-books/${featuredArticles[0].slug}`} className="group block h-full">
              <div className="relative aspect-[3/4] lg:h-full rounded-lg overflow-hidden">
                <Image
                  src={featuredArticles[0].image}
                  alt={featuredArticles[0].title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`${featuredArticles[0].categoryColor} text-white text-xs px-3 py-1 rounded`}>
                    {featuredArticles[0].category}
                  </span>
                </div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-white text-lg font-semibold leading-tight group-hover:text-accent transition-colors">
                    {featuredArticles[0].title}
                  </h3>
                  {featuredArticles[0].excerpt && (
                    <p className="text-gray-300 text-sm mt-2 line-clamp-2">
                      {featuredArticles[0].excerpt}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </div>

          {/* Right Articles - 2x2 Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuredArticles.slice(1, 5).map((article) => (
              <Link key={article.id} href={`/beyond-bar-books/${article.slug}`} className="group">
                <div className="relative aspect-video rounded-lg overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`${article.categoryColor} text-white text-xs px-2 py-0.5 rounded`}>
                      {article.category}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors">
                      {article.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Articles Grid - 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {articles.map((article) => (
            <Link key={article.id} href={`/beyond-bar-books/${article.slug}`} className="group">
              <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`${article.categoryColor} text-white text-xs px-2 py-0.5 rounded`}>
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div>
                <p className="text-accent text-xs mb-1">Bất kỳ topic</p>
                <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-2">
                  {article.title}
                </h3>
                {article.excerpt && (
                  <p className="text-gray-400 text-xs line-clamp-2">
                    {article.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Articles - 3 cards with colored backgrounds */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {bottomArticles.map((article) => (
            <Link key={article.id} href={`/beyond-bar-books/${article.slug}`} className="group">
              <div className="relative aspect-video rounded-lg overflow-hidden mb-3 bg-primary-bg-light">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Badge on image */}
                <div className="absolute top-3 left-3">
                  <span className={`${article.categoryColor} text-white text-xs px-2 py-0.5 rounded`}>
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div>
                <p className="text-accent text-xs mb-1">Bất kỳ topic</p>
                <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-2">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-xs line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* More Articles - 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {moreArticles.map((article) => (
            <Link key={article.id} href={`/beyond-bar-books/${article.slug}`} className="group">
              <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              
              <div>
                <p className="text-accent text-xs mb-1">Bất kỳ topic</p>
                <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-2">
                  {article.title}
                </h3>
                <p className="text-gray-400 text-xs line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center">
          <button className="flex items-center gap-2 text-accent hover:text-accent-light transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Đang tải thêm</span>
          </button>
        </div>
      </div>
    </section>
  );
}
