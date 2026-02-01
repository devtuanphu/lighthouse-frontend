"use client";

import Image from "next/image";
import Link from "next/link";

// Mock data for article
const articleData = {
  title: "Pháp luật về quyền đơn phương chấm dứt hợp đồng lao động của người lao động, qua thực tiễn tại các doanh nghiệp trên địa bàn tỉnh Gia Lai",
  author: "Admin LDM",
  date: "15/01/2024",
  category: "Luật Lao động",
  readTime: "10 phút đọc",
  image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
  content: `
    <p>Người lao động khi tham gia quan hệ lao động, ký kết hợp đồng lao động với người sử dụng lao động phải tuân thủ các quy định của pháp luật về thời hạn báo trước khi muốn chấm dứt hợp đồng lao động.</p>

    <h2>Khái Niệm Về Đơn Phương Chấm Dứt Hợp Đồng</h2>
    <p>Đơn phương chấm dứt hợp đồng lao động là việc một bên (người lao động hoặc người sử dụng lao động) tự ý chấm dứt hợp đồng lao động mà không cần sự đồng ý của bên còn lại, trong những trường hợp được pháp luật cho phép.</p>

    <h2>Quy Định Của Bộ Luật Lao Động 2019</h2>
    <p>Theo Điều 35 Bộ luật Lao động 2019, người lao động có quyền đơn phương chấm dứt hợp đồng lao động nhưng phải báo trước cho người sử dụng lao động như sau:</p>
    <ul>
      <li>Ít nhất 45 ngày đối với hợp đồng lao động không xác định thời hạn</li>
      <li>Ít nhất 30 ngày đối với hợp đồng lao động xác định thời hạn từ 12 tháng đến 36 tháng</li>
      <li>Ít nhất 3 ngày làm việc đối với hợp đồng lao động xác định thời hạn dưới 12 tháng</li>
    </ul>

    <p>Tuy nhiên, trong một số trường hợp đặc biệt, người lao động có quyền đơn phương chấm dứt hợp đồng lao động mà không cần báo trước:</p>
    <ul>
      <li>Không được bố trí theo đúng công việc, địa điểm làm việc hoặc không được bảo đảm điều kiện làm việc theo thỏa thuận</li>
      <li>Không được trả đủ lương hoặc trả lương không đúng thời hạn</li>
      <li>Bị người sử dụng lao động ngược đãi, đánh đập hoặc có lời nói, hành vi nhục mạ, hành vi làm ảnh hưởng đến sức khỏe, nhân phẩm, danh dự</li>
    </ul>

    <h2>Thực Tiễn Thực Hiện Quyền Đơn Phương Chấm Dứt Hợp Đồng</h2>
    <p>Trong thực tiễn tại các doanh nghiệp trên địa bàn tỉnh Gia Lai, việc thực hiện quyền đơn phương chấm dứt hợp đồng lao động còn gặp nhiều vướng mắc, bất cập.</p>
  `,
  document: {
    title: "Bộ luật Lao động 2019",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
  }
};

const relatedArticles = [
  {
    id: 1,
    slug: "nguyen-tac-giai-quyet-tranh-chap",
    title: "Nguyên tắc giải quyết tranh chấp lao động theo pháp luật hiện hành",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=200&q=80",
    date: "12/01/2024"
  },
  {
    id: 2,
    slug: "quyen-loi-nguoi-lao-dong",
    title: "Quyền lợi của người lao động khi doanh nghiệp phá sản",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&q=80",
    date: "10/01/2024"
  },
  {
    id: 3,
    slug: "hop-dong-thu-viec",
    title: "Hợp đồng thử việc và những điều cần lưu ý",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&q=80",
    date: "08/01/2024"
  },
];

export default function ELibraryDetailPage() {
  return (
    <section className="py-16 pt-32 lg:pt-40">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 mb-6 text-sm">
              <Link href="/e-library" className="text-gray-400 hover:text-accent">
                E-Library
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

            {/* Document Preview */}
            <div className="bg-primary-bg-light rounded-xl p-6 mb-8">
              <h3 className="text-white font-semibold mb-4">Tài liệu tham khảo</h3>
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-28 rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={articleData.document.image}
                    alt={articleData.document.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-gray-300 text-sm mb-2">{articleData.document.title}</p>
                  <button className="text-accent text-sm hover:underline">
                    Xem chi tiết →
                  </button>
                </div>
              </div>
            </div>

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
                      href={`/e-library/${article.slug}`}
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

              {/* Tags */}
              <div className="bg-primary-bg-light rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Luật Lao động", "Hợp đồng", "Quyền lao động", "Doanh nghiệp"].map((tag) => (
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
