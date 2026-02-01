"use client";

import Image from "next/image";
import Link from "next/link";

// Mock data for opportunity
const opportunityData = {
  title: "Cuộc thi Ánh sáng công lý – Dawn Of Justice",
  category: "Cuộc thi",
  image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
  organizer: "CLB Hùng Biện – Đoàn TN Trường ĐH Kiểm sát",
  schedule: "Tháng 5 hàng năm",
  contact: "anhsangcongly.hpu@gmail.com",
  applyLink: "#",
  description: `Cuộc thi Ánh Sáng Công Lý – Dawn of Justice không chỉ đơn thuần là một cuộc thi pháp luật. Đây chính là sân chơi để các sinh viên luật tại Hà Nội thể hiện tài năng, kỹ năng tranh biện và hùng biện của mình. Được tổ chức bởi đoàn thanh niên Trường Đại Học Kiểm Sát Hà Nội, với sự hỗ trợ nhiệt tình của CLB Hùng Biện, cuộc thi đã thu hút sự quan tâm của nhiều sinh viên.

Tham gia cuộc thi này, các bạn sinh viên có cơ hội kiểm tra và nâng cao kiến thức pháp lý của mình qua các phần thi lý thuyết. Điều này không chỉ củng cố kiến thức nền tảng về luật pháp mà còn giúp các sinh viên tự tin hơn khi bước vào môi trường làm việc thực tế. Bên cạnh đó, các phần thi thực hành sẽ hỗ trợ sinh viên rèn luyện kỹ năng tranh tụng và hùng biện – những kỹ năng rất quan trọng cho một luật sư tương lai.

Không chỉ dừng lại ở kiến thức, cuộc thi Ánh Sáng Công Lý còn là cơ hội tuyệt vời để các bạn sinh viên phát triển kỹ năng mềm như làm việc nhóm, giao tiếp, quản lý thời gian và giải quyết vấn đề. Tham gia cuộc thi cũng giúp sinh viên mở rộng mối quan hệ, gặp gỡ và giao lưu với các bạn sinh viên luật đến từ những trường đại học khác trên địa bàn Hà Nội. Đây là thời điểm lý tưởng để khẳng định bản thân và thể hiện đam mê với ngành luật.`,
  secondaryImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
  secondaryTitle: "ÁNH SÁNG CÔNG LÝ",
};

const otherOpportunities = [
  {
    id: 1,
    slug: "the-asean-moot-vietnam-national-round",
    title: "The ASEAN Moot – Vietnam National Round",
    organizer: "Hội Luật gia Việt Nam (VLA)",
    schedule: "Tháng 7 hằng năm",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
    description: "Đơn vị tổ chức: Hội Luật gia Việt Nam (VLA). Thời gian tổ chức: Tháng 7 hàng năm Thông tin.",
  },
  {
    id: 2,
    slug: "cuoc-thi-hoa-giai-thuong-mai-viet-nam-vcmc",
    title: "Cuộc Thi Hoà Giải Thương Mại Việt Nam – VCMC",
    organizer: "Trung tâm Hòa giải Việt Nam (VMC)",
    schedule: "Tháng 8 hằng năm",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    description: "Đơn vị tổ chức: Trung tâm Hòa giải Việt Nam (VMC) phối hợp với các trường Đại học Luật Thư.",
  },
  {
    id: 3,
    slug: "cuoc-thi-v-med-vietnam-mediation-moot",
    title: "Cuộc thi V-Med – Vietnam Mediation Moot",
    organizer: "VMC",
    schedule: "Tháng 9 hằng năm",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    description: "Đơn vị tổ chức: VMC. Trung tâm hòa giải thương mại Quốc tế Việt Nam. Thời gian tổ chức: Tháng.",
  },
  {
    id: 4,
    slug: "dav-model-united-nations",
    title: "DAV Model United Nations",
    organizer: "CLB DAVMUN",
    schedule: "Tháng 8 hằng năm",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80",
    description: "Đơn vị tổ chức: CLB DAVMUN – Học viện Ngoại giao. Thời gian tổ chức: Tháng 8 hàng năm Thông.",
  },
];

export default function OpportunityDetailPage() {
  return (
    <section className="py-16 pt-32 lg:pt-40 bg-body-bg">
      <div className="container">
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          {/* Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
              <Image
                src={opportunityData.image}
                alt={opportunityData.title}
                fill
                className="object-cover"
              />
            </div>
            {/* Secondary Image */}
            <div className="relative aspect-video rounded-lg overflow-hidden bg-gradient-to-br from-red-900 to-red-700">
              <Image
                src={opportunityData.secondaryImage}
                alt={opportunityData.secondaryTitle}
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white text-lg font-bold tracking-wider">
                  {opportunityData.secondaryTitle}
                </p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-7">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              {opportunityData.title}
            </h1>

            {/* Apply Button */}
            <Link
              href={opportunityData.applyLink}
              className="inline-block bg-accent hover:bg-accent-light text-white px-6 py-2.5 rounded font-medium transition-colors mb-6"
            >
              Liên kết tới chương trình học bổng
            </Link>

            {/* Info */}
            <div className="space-y-3 mb-8">
              <p className="text-white">
                <span className="font-semibold">Đơn vị tổ chức:</span>{" "}
                <span className="text-accent">{opportunityData.organizer}</span>
              </p>
              <p className="text-white">
                <span className="font-semibold">Thời gian tổ chức:</span>{" "}
                <span className="text-gray-300">{opportunityData.schedule}</span>
              </p>
              <p className="text-white">
                <span className="font-semibold">Thông tin liên hệ:</span>{" "}
                <a href={`mailto:${opportunityData.contact}`} className="text-accent hover:underline">
                  {opportunityData.contact}
                </a>
              </p>
            </div>

            {/* Description */}
            <div className="text-gray-300 leading-relaxed whitespace-pre-line text-sm">
              {opportunityData.description}
            </div>
          </div>
        </div>

        {/* Other Opportunities */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            <span className="text-accent">Các chương trình</span> học bổng khác
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
            {otherOpportunities.map((opp) => (
              <Link
                key={opp.id}
                href={`/opportunities/${opp.slug}`}
                className="group"
              >
                <div className="relative aspect-square rounded-lg overflow-hidden mb-3">
                  <Image
                    src={opp.image}
                    alt={opp.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-white text-sm font-semibold line-clamp-2 group-hover:text-accent transition-colors mb-1">
                  {opp.title}
                </h3>
                <p className="text-gray-400 text-xs line-clamp-3">
                  {opp.description}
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
            <button className="w-10 h-10 rounded-lg font-medium text-gray-400 hover:text-white hover:bg-white/10">4</button>
            <button className="w-10 h-10 rounded-lg font-medium text-gray-400 hover:text-white hover:bg-white/10">5</button>
            <button className="px-4 py-2 text-gray-400 hover:text-white transition-colors">
              Next »
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
