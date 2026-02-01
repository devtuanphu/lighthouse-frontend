"use client";

import Image from "next/image";
import Link from "next/link";

// Mock data for organization
const organizationData = {
  name: "Baker McKenzie Vietnam",
  category: "LawFirm",
  logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&q=80",
  description: `Baker McKenzie được thành lập tại Việt Nam khám phá trọng năm lượng với khặng cành, vị thật với sự tin tiền kế của các thường mại. Luật sư của Công ty tại đây và có các vấn đề của ngoại giao về mãng một, những giao bao cách luật sư của Việt Nam. 

Baker McKenzie tại Việt Nam đã phù giải cho các khách hàng, cả trong và ngoài nước, trong việc nhiều hoạt Merger & Acquisition, M&A kính cải cách như: M&A, IPO, các dự án tư pháp hơn/hàng hoá, liên doanh, thiết lập các công ty con nước ngoại của các thị trường Việt.

Để được biết thêm các chi tiết, vui lòng ghé thăm https://bakermckenzie.com/en/locations/asia-pacific/vietnam. Công ty chẳng hạn Hà Nội và TP.HCM với khoảng 70 Luật sư thực tế.

Luật sư nổi bật: Baker McKenzie Việt Nam có nhiều Luật sư được xếp hạng cặp với các hạng mục kiểm soạn Chambers Asia Pacific, Rán 1000 như Luật sư Những Nguyễn Mạnh Dũng.

Một số giao dịch tiểu biểu: (i) Tư vấn Quỹ Quản Thị Trường Châu Á của The Carlyle Group trong việc mua lại số cổ phần thiểu số tại Công ty Vĩnh Hoàn với tổng giá trị doanh thu lên đến 25 triệu USD; (ii) Tư vấn cho Coteccons Group về các hoạt động M&A và tái cấu trúc tập đoàn.`,
  teamMembers: [
    {
      id: 1,
      name: "Nguyễn Mạnh Dũng",
      title: "Partner",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    },
    {
      id: 2,
      name: "Trần Văn Minh",
      title: "Senior Associate",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    },
    {
      id: 3,
      name: "Lê Thị Hương",
      title: "Associate",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    },
    {
      id: 4,
      name: "Phạm Văn Hậu",
      title: "Associate",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    },
    {
      id: 5,
      name: "Nguyễn Thị Lan",
      title: "Junior Associate",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    },
    {
      id: 6,
      name: "Hoàng Văn Thắng",
      title: "Associate",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
    },
  ],
  keyContacts: [
    {
      name: "Nguyễn Mạnh Dũng - Baker McKenzie",
      description: "Luật sư Dũng có nhiều năm kinh nghiệm trong lĩnh vực M&A, Private Equity và Corporate tại Việt Nam...",
    },
    {
      name: "Trần Văn Minh - Managing Associate",
      description: "Luật sư Minh chuyên về tranh tụng thương mại và giải quyết tranh chấp với hơn 10 năm kinh nghiệm...",
    },
  ],
};

const otherOrganizations = [
  {
    id: 1,
    slug: "dilinh-legal",
    name: "DILINH Legal",
    description: "Văn phòng Luật sư DILINH được thành lập với mục đích mang đến các dịch vụ pháp lý chất lượng cao cho khách hàng.",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=300&q=80",
  },
  {
    id: 2,
    slug: "asia-counsel",
    name: "Asia Counsel",
    description: "Asia Counsel là công ty luật quốc tế hoạt động tại Việt Nam với đội ngũ luật sư giàu kinh nghiệm.",
    logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&q=80",
  },
  {
    id: 3,
    slug: "dn-legal-dao-nguyen",
    name: "DN Legal Đào Nguyên Lawyers",
    description: "Công ty Luật TNHH Đào Nguyên cung cấp dịch vụ tư vấn pháp lý toàn diện cho doanh nghiệp và cá nhân.",
    logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&q=80",
  },
  {
    id: 4,
    slug: "mhm",
    name: "Mori Hamada & Matsumoto",
    description: "Mori Hamada & Matsumoto là văn phòng luật hàng đầu Nhật Bản với chi nhánh tại Việt Nam.",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&q=80",
  },
];

export default function ConnectDetailPage() {
  return (
    <section className="py-16 pt-32 lg:pt-40 bg-body-bg">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            {organizationData.name}
          </h1>
          <span className="inline-block bg-accent text-white text-sm px-4 py-1.5 rounded">
            {organizationData.category}
          </span>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          {/* Logo/Banner */}
          <div className="lg:col-span-4">
            <div className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden">
              <Image
                src={organizationData.logo}
                alt={organizationData.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Description */}
          <div className="lg:col-span-8">
            <div className="bg-amber-50 rounded-lg p-6 lg:p-8">
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-800 leading-relaxed whitespace-pre-line text-sm">
                  {organizationData.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div className="mb-16">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-6">
            {organizationData.teamMembers.map((member) => (
              <div key={member.id} className="text-center group">
                <div className="relative aspect-square rounded-lg overflow-hidden mb-2 bg-gray-800">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-white text-xs font-medium">{member.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Contacts */}
        <div className="mb-16 bg-amber-50 rounded-lg p-6 lg:p-8">
          <div className="space-y-6">
            {organizationData.keyContacts.map((contact, index) => (
              <div key={index}>
                <h3 className="text-gray-900 font-semibold mb-2">• {contact.name}</h3>
                <p className="text-gray-700 text-sm leading-relaxed pl-4">
                  {contact.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Other Organizations */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-playfair), serif' }}>
            <span className="text-accent">Các LawFirm</span> & Tổ chức Khác
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {otherOrganizations.map((org) => (
              <Link
                key={org.id}
                href={`/connect/${org.slug}`}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative aspect-video bg-gray-100">
                  <Image
                    src={org.logo}
                    alt={org.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-gray-900 font-bold text-sm mb-2 group-hover:text-accent transition-colors">
                    {org.name}
                  </h3>
                  <p className="text-gray-600 text-xs line-clamp-3">
                    {org.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
