"use client";

import Image from "next/image";
import Link from "next/link";

// Mock data for article
const articleData = {
  title: "Kinh nghiệm ôn thi và vượt qua kỳ thi tuyển sinh đào tạo Thạc sĩ Luật học tại Đại học Luật Hà Nội",
  author: "Nguyễn Minh Anh",
  date: "15/01/2024",
  category: "Kinh nghiệm học tập",
  readTime: "8 phút đọc",
  image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
  content: `
    <p>Kỳ thi tuyển sinh đào tạo Thạc sĩ Luật học tại Đại học Luật Hà Nội là một trong những kỳ thi khó và cạnh tranh nhất trong lĩnh vực pháp lý. Bài viết này chia sẻ những kinh nghiệm quý báu từ những người đã vượt qua kỳ thi này.</p>

    <h2>1. Chuẩn bị tâm lý</h2>
    <p>Trước hết, bạn cần xác định rõ mục tiêu và động lực của mình. Việc học Thạc sĩ Luật không chỉ đòi hỏi kiến thức chuyên sâu mà còn cần sự kiên trì và quyết tâm cao.</p>

    <h2>2. Lập kế hoạch học tập</h2>
    <p>Một kế hoạch học tập chi tiết sẽ giúp bạn:</p>
    <ul>
      <li>Phân bổ thời gian hợp lý cho từng môn thi</li>
      <li>Đảm bảo bao quát được toàn bộ nội dung</li>
      <li>Có thời gian ôn tập và làm đề thử</li>
      <li>Tránh tình trạng học dồn vào phút chót</li>
    </ul>

    <h2>3. Tài liệu ôn tập</h2>
    <p>Các tài liệu cần thiết:</p>
    <ul>
      <li>Giáo trình chính thức của Đại học Luật Hà Nội</li>
      <li>Đề thi các năm trước</li>
      <li>Các văn bản pháp luật liên quan</li>
      <li>Tài liệu bổ sung từ các nguồn uy tín</li>
    </ul>

    <h2>4. Phương pháp học hiệu quả</h2>
    <p>Thay vì học thuộc lòng, hãy tập trung vào việc hiểu bản chất vấn đề. Kết hợp đọc với ghi chép, sơ đồ tư duy và thảo luận nhóm để củng cố kiến thức.</p>

    <h2>5. Kỹ năng làm bài thi</h2>
    <p>Trong phòng thi, cần chú ý:</p>
    <ul>
      <li>Đọc kỹ đề bài trước khi làm</li>
      <li>Phân bổ thời gian hợp lý cho từng câu</li>
      <li>Trình bày rõ ràng, logic</li>
      <li>Dành thời gian kiểm tra lại bài</li>
    </ul>

    <p>Chúc các bạn thành công trong kỳ thi sắp tới!</p>
  `,
};

const relatedArticles = [
  {
    id: 1,
    slug: "cuoc-song-sinh-vien-luat",
    title: "Cuộc sống sinh viên Luật: Những điều bạn cần biết",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=200&q=80",
    date: "12/01/2024"
  },
  {
    id: 2,
    slug: "ky-nang-tranh-tung",
    title: "Kỹ năng tranh tụng cho sinh viên Luật",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=200&q=80",
    date: "10/01/2024"
  },
  {
    id: 3,
    slug: "hanh-trinh-tro-thanh-luat-su",
    title: "Hành trình trở thành Luật sư - Chia sẻ từ người trong nghề",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    date: "08/01/2024"
  },
];

const featuredPosts = [
  {
    id: 1,
    slug: "gop-y-phat-trien",
    title: "Góp ý phát triển",
    description: "Những góp ý về việc phát triển cộng đồng sinh viên Luật",
    image: "https://images.unsplash.com/photo-1521791055366-0d553872125f?w=200&q=80"
  },
  {
    id: 2,
    slug: "chia-se-kinh-nghiem",
    title: "Chia sẻ kinh nghiệm",
    description: '"Never stop testing your limit" - Chia sẻ từ Luật sư trẻ',
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80"
  }
];

export default function BeyondBarBooksDetailPage() {
  return (
    <section className="py-16 pt-32 lg:pt-40">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-6 text-sm">
              <Link href="/beyond-bar-books" className="text-gray-400 hover:text-accent">
                Beyond The Bar & Books
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-accent">{articleData.category}</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              {articleData.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {articleData.author}
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {articleData.date}
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {articleData.readTime}
              </span>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
              <Image
                src={articleData.image}
                alt={articleData.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div 
              className="prose prose-invert prose-lg max-w-none mb-8"
              dangerouslySetInnerHTML={{ __html: articleData.content }}
              style={{
                lineHeight: '1.8',
              }}
            />

            {/* Share */}
            <div className="flex items-center gap-4 py-6 border-t border-gray-800">
              <span className="text-gray-400 text-sm">Chia sẻ:</span>
              <div className="flex gap-3">
                <button className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </button>
                <button className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-700 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </button>
                <button className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Comments */}
            <div className="mt-8">
              <h3 className="text-xl font-bold text-white mb-6">Bình luận</h3>
              <div className="bg-primary-bg-light rounded-xl p-6">
                <textarea
                  placeholder="Viết bình luận của bạn..."
                  rows={4}
                  className="w-full px-4 py-3 bg-body-bg border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent resize-none mb-4"
                />
                <button className="bg-accent hover:bg-accent-light text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors">
                  Gửi bình luận
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-8">
              {/* Related Articles */}
              <div className="bg-primary-bg-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                  Bài viết có liên quan
                </h3>
                <div className="space-y-4">
                  {relatedArticles.map((article) => (
                    <Link 
                      key={article.id}
                      href={`/beyond-bar-books/${article.slug}`}
                      className="flex gap-4 group"
                    >
                      <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-gray-300 text-sm line-clamp-2 group-hover:text-accent transition-colors">
                          {article.title}
                        </h4>
                        <p className="text-gray-500 text-xs mt-1">{article.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Featured Posts */}
              <div className="bg-primary-bg-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                  BÀI VIẾT MỚI
                </h3>
                <div className="space-y-4">
                  {featuredPosts.map((post) => (
                    <Link 
                      key={post.id}
                      href={`/beyond-bar-books/${post.slug}`}
                      className="block group"
                    >
                      <div className="flex gap-4">
                        <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-accent text-sm font-medium mb-1">
                            {post.title}
                          </h4>
                          <p className="text-gray-400 text-xs line-clamp-2">
                            {post.description}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="bg-primary-bg-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Kinh nghiệm", "Thạc sĩ", "Ôn thi", "Đại học Luật"].map((tag) => (
                    <Link
                      key={tag}
                      href="#"
                      className="px-3 py-1 bg-body-bg text-gray-400 text-xs rounded-full hover:bg-accent hover:text-white transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
