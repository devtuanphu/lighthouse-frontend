"use client";

import Image from "next/image";
import Link from "next/link";

// Mock data for document
const documentData = {
  title: "Án lệ Việt Nam – Phân tích và Luận giải (Tập 2: Từ Án lệ số 44 đến Án lệ số 70)",
  author: "TS. LS. Lưu Tiến Dũng",
  publisher: "NHÀ XUẤT BẢN TƯ PHÁP",
  price: "280.000 VND",
  category: "Sách bình luận",
  image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
  description: `Cuốn sách "Án lệ Việt Nam – Phân tích và Luận Giải (Tập 2) (Từ Án lệ số 44 đến Án lệ số 70)" do Luật sư, TS. Lưu Tiến Dũng biên soạn, là một tài liệu pháp lý hữu ích cho những độc giả muốn tìm hiểu về các án lệ tại Việt Nam. Với hơn ba mươi năm kinh nghiệm hành nghề luật sư và từng công tác tại Ban Thư ký Chính án Tòa án nhân dân tối cao, tác giả đã biến soạn cuốn sách này một cách công phu, phân tích các án lệ dựa trên các quy định pháp luật hiện hành, giúp người đọc hiểu và khai cuốc hơn các xét luận pháp lý của các án lệ đã được công bố.

Trong quá trình phân tích và luận giải của tác giả, tác giả tôn trọng đức suy diễn pháp luật, kiến quan, không chỉ "giải" hơn 2 các quy định đã kể trong phần đầu của cún lệ mà còn liện gần các quy định khác tại thời điểm giải quyết vụ án, thời điểm công bố án lệ và sau khi công bố án lệ.

Điều này giúp bạn đọc dễ dàng "soi chiếu" nội dung từng án lệ với các quy định pháp luật có liên quan. Qua nội dung án lệ, tác giả khái quát các xét luận pháp lý của từng án lệ, phân tích các kết luận đã đưa triền các quy định pháp luật hiện hành để làm rõ "bao chữa" của từng án lệ.

Tác giả cũng luận sâng về các nội dung như: các án lệ đã "bổ sung" quy phạm pháp luật nào còn thiếu, đã "giải thích" quy định nào của pháp luật còn chưa rõ hoặc có nhiều cách hiểu khác nhau, và các quy định pháp luật nào đã có sẵn có thể áp dụng đối với tình huống án lệ.

Ngoài ra, tác giả còn phân tích các tình tiết đặc trung của tình huống án lệ và các vấn đề cần lưu ý khi áp dụng án lệ.`,
};

const relatedBooks = [
  {
    id: 1,
    slug: "hop-dong-cho-vay-trong-linh-vuc-tin-dung-ngan-hang",
    title: "Hợp đồng cho vay trong lĩnh vực tín dụng ngân hàng – Lý luận và thực tiễn áp dụng",
    author: "TS. LS. Lương Khải Ân",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
    publisher: "NXB Tư Pháp",
  },
  {
    id: 2,
    slug: "soan-thao-hop-dong-thuc-chien",
    title: "Soạn thảo hợp đồng thực chiến",
    author: "TS. Hoàng Minh",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    publisher: "NXB Chính Trị",
  },
  {
    id: 3,
    slug: "binh-luan-khoa-hoc-luat-dat-dai-nam-2024",
    title: "Bình luận khoa học Luật Đất đai năm 2024",
    author: "PGS.TS. Nguyễn Văn A",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
    publisher: "NXB Tư Pháp",
  },
  {
    id: 4,
    slug: "chuyen-phap-dinh",
    title: "Chuyện pháp đình",
    author: "LS. Trần B",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    publisher: "NXB Văn Học",
  },
];

export default function DocumentDetailPage() {
  return (
    <section className="py-16 pt-32 lg:pt-40">
      <div className="container">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          {/* Book Cover */}
          <div className="lg:col-span-4">
            <div className="relative aspect-3/4 rounded-lg overflow-hidden shadow-2xl max-w-[300px] mx-auto lg:mx-0">
              <Image
                src={documentData.image}
                alt={documentData.title}
                fill
                className="object-cover"
              />
              {/* Publisher badge */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/80 py-3 px-4 text-center">
                <p className="text-white text-xs font-medium">{documentData.publisher}</p>
              </div>
            </div>
          </div>

          {/* Book Info */}
          <div className="lg:col-span-8">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              {documentData.title}
            </h1>

            {/* Category */}
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span className="text-gray-400 text-sm">{documentData.category}</span>
            </div>

            {/* Price */}
            <p className="text-3xl font-bold text-accent mb-6">{documentData.price}</p>

            {/* Buy Button */}
            <button className="bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-lg font-semibold transition-colors mb-8 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Mua sách
            </button>

            {/* Description */}
            <div className="border-t border-gray-800 pt-6">
              <h2 className="text-xl font-bold text-white mb-4">Giới thiệu</h2>
              <p className="text-gray-300 text-sm mb-4">
                <span className="font-semibold text-white">Tác giả: {documentData.author}</span>
              </p>
              <div className="text-gray-400 text-sm leading-relaxed whitespace-pre-line">
                {documentData.description}
              </div>
            </div>
          </div>
        </div>

        {/* Related Books */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            <span className="text-accent">Các sách</span> khác
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedBooks.map((book) => (
              <Link 
                key={book.id}
                href={`/documents/${book.slug}`}
                className="group"
              >
                <div className="relative aspect-3/4 rounded-lg overflow-hidden mb-3 shadow-lg">
                  <Image
                    src={book.image}
                    alt={book.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Accent corner */}
                  <div className="absolute top-0 right-0 w-8 h-8 bg-accent flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 3v18l7-5 7 5V3H5z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-white text-sm font-medium line-clamp-2 group-hover:text-accent transition-colors mb-1">
                  {book.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
