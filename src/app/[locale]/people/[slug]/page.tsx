"use client";

import Image from "next/image";
import Link from "next/link";

// Mock data for person
const personData = {
  name: "ThS. LS. Nguyễn Tiến Đạt",
  title: "Sở hữu trí tuệ và Học bổng Fulbright",
  episode: "The Humans of Law | EP02",
  tags: [
    { label: "Apple Podcast", color: "bg-purple-600" },
    { label: "YouTube", color: "bg-red-600" },
    { label: "Spotify", color: "bg-green-600" },
  ],
  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  videoThumbnail: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80",
  videoUrl: "https://www.youtube.com/watch?v=example",
  articleTitle: "Khám Phá Ngành Luật Sở Hữu Trí Tuệ Qua Cuộc Trò Chuyện Với Luật Sư Nguyễn Tiến Đạt",
  content: `Trong tập thứ hai của series podcast The Humans of Law, LDM đã có mình có cơ chuyện với ThS. LS. Nguyễn Tiến Đạt, một người có gần 8 năm kinh nghiệm trong lĩnh vực sở hữu trí tuệ tại công ty luật cuốc sở BMVN, thành viên của Baker McKenzie. Cuộc trò chuyện không chỉ mang đến nhiêu góc nhìn cầu các về hành nghề luật mà còn chia sẻ những trải nghiệm phong phú của một luật sư thành công.

Luật sư Đạt đã xác định rằng, ngành luật sở hữu trí tuệ đang ngày càng phát triển và trở thành một lĩnh vực hấp dẫn đối với nhiều giới trẻ. Trong cuộc phỏng vấn, anh đã nói về rằng, nếu đấtnh trọi luật sở chuyện về sở hữu trí tuệ cần có một nền tảng vững chắc về sự đam mê với lĩnh vực luật. Anh đã chia sẻ kinh nghiệm và những điều thú vị cho những ai muốn theo đuổi sự nghiệp trong ngành luật.

Đặc biệt hơn, luật sư Đạt cũng nhấn mạnh tầm quan trọng của việc nhận học bổng Fulbright, một cơ hội vàng cho những ai muốn nâng cao trình độ. Anh đã chia sẻ về những thách thức khi chủn bị hồ sơ và những bài học kinh nghiệm quý báu qua trình học tập đây học Fordham. Cuộc trò chuyện cũng giúp định giá hiểu rõ hơn về những cơ hội và thách thức khi đi học ngành luật tại nước ngoài.`,
};

const otherLawyers = [
  {
    id: 1,
    slug: "nguyen-duy-hieu",
    name: "Nguyễn Duy Hiếu",
    title: "Giành học bổng Chevening ngành luật ở tuổi 25",
    episode: "The Humans of Law | EP10",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
    description: "Giành Học Bổng Chevening Ngành Luật của Nguyễn Duy Hiếu Hóc bổng Chevening, mặt trong những học bổng.",
  },
  {
    id: 2,
    slug: "nguyen-anh-tuan",
    name: "TS. LS. Nguyễn Anh Tuấn",
    title: "Hành trình từ giảng viên thành luật sư",
    episode: "The Humans of Law | EP09",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80",
    description: "Hành Trình Từ Giảng Viên Thành Luật Sư: Những Dấu Chuyển Đổi sinh hoạt trong tuần Học Tập được sáng.",
  },
  {
    id: 3,
    slug: "truong-nhat-quang",
    name: "LS. Trương Nhật Quang",
    title: "Đầu ấn mật thấp kỳ viết sách luật",
    episode: "The Humans of Law | EP08",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
    description: "Hành trình đong Sạch Luật: Cao LS. Trưng Nhật Quang Trong Học sở đã cùng podcast \"The.",
  },
  {
    id: 4,
    slug: "nguyen-dong-kien",
    name: "Nguyễn Đông Kiên",
    title: "Hiện thực hóa giấc mơ du học luật tại châu Âu",
    episode: "The Humans of Law | EP07",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
    description: "Luật từ học Đấu Bấu Đại Học Thọ Sở Luật Tại Châu Âu Trong lập trí 07 của series podcast.",
  },
];

export default function PeopleDetailPage() {
  return (
    <section className="py-16 pt-32 lg:pt-40 bg-body-bg">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            {personData.title} – {personData.name}
          </h1>
          <p className="text-gray-400 text-sm mb-4">{personData.episode}</p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {personData.tags.map((tag, index) => (
              <span 
                key={index}
                className={`${tag.color} text-white text-xs px-3 py-1 rounded`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Person Image */}
          <div className="lg:col-span-4">
            <div className="relative aspect-3/4 rounded-lg overflow-hidden">
              <Image
                src={personData.image}
                alt={personData.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Video Embed */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden">
              <Image
                src={personData.videoThumbnail}
                alt="Video thumbnail"
                fill
                className="object-cover"
              />
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <button className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </button>
              </div>
              {/* Video Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-sm">Xem trên YouTube</p>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="mb-16">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            {personData.articleTitle}
          </h2>
          <div className="text-gray-300 leading-relaxed whitespace-pre-line">
            {personData.content}
          </div>
        </div>

        {/* Other Lawyers */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            <span className="text-accent">Các Luật sư</span> khác
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
            {otherLawyers.map((lawyer) => (
              <Link
                key={lawyer.id}
                href={`/people/${lawyer.slug}`}
                className="group"
              >
                <div className="relative aspect-3/4 rounded-lg overflow-hidden mb-3">
                  <Image
                    src={lawyer.image}
                    alt={lawyer.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-accent text-xs mb-1">{lawyer.episode}</p>
                    <h3 className="text-white text-sm font-semibold line-clamp-2 group-hover:text-accent transition-colors">
                      {lawyer.title}
                    </h3>
                  </div>
                </div>
                <p className="text-gray-400 text-xs line-clamp-3">
                  {lawyer.description}
                </p>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2">
            <button className="px-4 py-2 text-gray-400 hover:text-white transition-colors">
              « Previous
            </button>
            <button className="w-10 h-10 rounded-lg font-medium bg-accent text-white">1</button>
            <button className="w-10 h-10 rounded-lg font-medium text-gray-400 hover:text-white hover:bg-white/10">2</button>
            <button className="w-10 h-10 rounded-lg font-medium text-gray-400 hover:text-white hover:bg-white/10">3</button>
            <button className="px-4 py-2 text-gray-400 hover:text-white transition-colors">
              Next »
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
