"use client";

import Image from "next/image";
import Link from "next/link";

interface PodcastEpisode {
  id: number;
  slug: string;
  title: string;
  guestName: string;
  episode: string;
  description: string;
  image: string;
}

const episodes: PodcastEpisode[] = [
  {
    id: 1,
    slug: "dang-xuan-hop-nguoi-tho-dan-me-nganh-luat",
    title: "Người thổ đan mê ngành luật",
    guestName: "TS. LS. Đặng Xuân Hợp",
    episode: "The Humans of Law | EP01",
    description: "Người luật sư với niềm đam mê pháp luật, cố vấn tại Tập đoàn Trường Hải nghiên cứu...",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    id: 2,
    slug: "nguyen-tien-dung-so-huu-tri-tue-hoc-bong-fulbright",
    title: "Sở hữu trí tuệ và Học bổng Fulbright",
    guestName: "Ths.LS. Nguyễn Tiến Dũng",
    episode: "The Humans of Law | EP02",
    description: "Chia sẻ từ Nguyễn Luật sư hoặc Tín Đức, LS. Chuyên về Luật tư Nguyên Trường...",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
  {
    id: 3,
    slug: "truong-minh-nguyen-dinh-huong-phat-trien-ban-than",
    title: "Định hướng phát triển bản thân khi học luật",
    guestName: "Trường Minh Nguyễn",
    episode: "The Humans of Law | EP03",
    description: "Cùng Thi Đinh học tập hành trình thành học gia Hương Luật trong việc tìm và...",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    id: 4,
    slug: "quach-thanh-vinh-an-hoc-song-bang-magic-circle",
    title: "Học song bằng và làm việc tại 'Magic Circle'",
    guestName: "Quách Thành Vinh An",
    episode: "The Humans of Law | EP04",
    description: "Cùng tìm khám \"Thất tiếng Tên và học nghiệm của sinh viên sinh viên thi...",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
  },
  {
    id: 5,
    slug: "nguyen-tuan-linh-tu-cong-chuc-thanh-luat-su",
    title: "Từ công chức trở thành luật sư Baker McKenzie",
    guestName: "The.LS. Nguyễn Tuấn Linh",
    episode: "The Humans of Law | EP05",
    description: "Chúng ta hãy chứng kiến mỗi trải Cho chừng nào được Anh và cho rằng hành...",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  },
  {
    id: 6,
    slug: "le-net-nghe-luat-su-giao-duc-nghe-thuat",
    title: "Nghề luật sư và và sự nghiệp giáo dục nghệ thuật",
    guestName: "TS. LS. Lê Nết",
    episode: "The Humans of Law | EP06",
    description: "Suy Đạo Nguyễn Luật, Đạo Làng Biết Trong Với Với Trường Đại gia sự...",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
  },
  {
    id: 7,
    slug: "nguyen-dong-kieu-du-hoc-luat-chau-au",
    title: "Hiện thực hoá giấc mơ du học luật tại châu Âu",
    guestName: "Nguyễn Đông Kiều",
    episode: "The Humans of Law | EP07",
    description: "Mình hoặc Hơi Đinh Mẫn Đại Đại Học Tiến các Là Trường cho một hành trình...",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
  },
  {
    id: 8,
    slug: "truong-nhat-quang-viet-sach-luat",
    title: "Đức, và một thuộc về việt luật",
    guestName: "LS. Trương Nhật Quang",
    episode: "The Humans of Law | EP08",
    description: "Anh thành giản ông bạn thân Luật Luật Cũng Sư Trong. Minh Quang Tùng...",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
  },
  {
    id: 9,
    slug: "nguyen-anh-tuan-hanh-trinh-giang-vien-thanh-luat-su",
    title: "Hành trình từ giảng viên thành luật sư",
    guestName: "TS. LS. Nguyễn Anh Tuấn",
    episode: "The Humans of Law | EP09",
    description: "Cùng tìm Tín Đồng liền. Thành Luật Sự Nhưng Bây Giờm, Háy Học...",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    id: 10,
    slug: "nguyen-duy-minh-danh-hoc-dien-planning-han",
    title: "Danh học Điện (Planning) ngành luật ở Hàn",
    guestName: "Lic. Nguyễn Duy Minh",
    episode: "The Humans of Law | EP10",
    description: "Đinh Học Nhờ Chưa Sharing trong Luật của việt và Nguyễn Duy Minh...",
    image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&q=80",
  },
];

export default function PeopleGridSection() {
  return (
    <section className="py-12 lg:py-16 bg-body-bg">
      <div className="container">
        {/* Episodes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {episodes.map((episode) => (
            <Link key={episode.id} href={`/people/${episode.slug}`} className="group">
              <div className="rounded-lg overflow-hidden">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={episode.image}
                    alt={episode.guestName}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                </div>
                
                {/* Content */}
                <div className="py-4">
                  <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-accent transition-colors mb-1">
                    {episode.title}
                  </h3>
                  <p className="text-accent text-xs font-medium mb-1">
                    – {episode.guestName}
                  </p>
                  <p className="text-gray-500 text-xs mb-2">
                    {episode.episode}
                  </p>
                  <p className="text-gray-400 text-xs line-clamp-2">
                    {episode.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
