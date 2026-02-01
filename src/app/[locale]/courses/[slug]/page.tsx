"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Lesson {
  id: number;
  title: string;
  duration: string;
  isPreview: boolean;
}

interface Module {
  id: number;
  title: string;
  lessons: Lesson[];
}

const courseData = {
  title: "Luật Doanh Nghiệp Căn Bản",
  subtitle: "Khóa học toàn diện về pháp luật doanh nghiệp dành cho sinh viên và người mới bắt đầu",
  instructor: {
    name: "TS. LS. Nguyễn Văn Minh",
    title: "Giảng viên Đại học Luật Hà Nội",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    bio: "Hơn 15 năm kinh nghiệm trong lĩnh vực tư vấn pháp luật doanh nghiệp. Tác giả của nhiều sách và bài nghiên cứu về Luật Doanh nghiệp Việt Nam.",
  },
  image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
  price: 1500000,
  originalPrice: 2500000,
  rating: 4.8,
  reviewCount: 256,
  studentCount: 1234,
  duration: "12 giờ",
  lessonCount: 45,
  level: "Cơ bản",
  language: "Tiếng Việt",
  certificate: true,
  lastUpdated: "Tháng 1, 2024",
  description: `Khóa học "Luật Doanh Nghiệp Căn Bản" được thiết kế dành cho sinh viên luật, những người mới bắt đầu tìm hiểu về pháp luật doanh nghiệp, và các cá nhân muốn hiểu rõ hơn về các quy định pháp lý liên quan đến hoạt động kinh doanh tại Việt Nam.

Khóa học bao gồm các nội dung chính:
• Tổng quan về Luật Doanh nghiệp 2020
• Các loại hình doanh nghiệp và đặc điểm pháp lý
• Quy trình thành lập và đăng ký doanh nghiệp
• Quản trị nội bộ doanh nghiệp
• Quyền và nghĩa vụ của thành viên, cổ đông
• Tổ chức lại, giải thể và phá sản doanh nghiệp`,
  whatYouLearn: [
    "Hiểu rõ cấu trúc và nội dung của Luật Doanh nghiệp 2020",
    "Phân biệt các loại hình doanh nghiệp và lựa chọn phù hợp",
    "Nắm vững quy trình thành lập doanh nghiệp",
    "Hiểu về quản trị công ty và các cơ quan quản lý",
    "Biết cách xử lý các vấn đề pháp lý thường gặp",
    "Áp dụng kiến thức vào thực tiễn qua case study",
  ],
  requirements: [
    "Không yêu cầu kiến thức pháp lý trước đó",
    "Có tinh thần học hỏi và nghiên cứu",
    "Máy tính hoặc điện thoại có kết nối internet",
  ],
};

const modules: Module[] = [
  {
    id: 1,
    title: "Giới thiệu tổng quan về Luật Doanh nghiệp",
    lessons: [
      { id: 1, title: "Chào mừng đến với khóa học", duration: "5:00", isPreview: true },
      { id: 2, title: "Lịch sử phát triển pháp luật doanh nghiệp Việt Nam", duration: "15:30", isPreview: true },
      { id: 3, title: "Cấu trúc Luật Doanh nghiệp 2020", duration: "12:00", isPreview: false },
      { id: 4, title: "Các văn bản hướng dẫn thi hành", duration: "10:00", isPreview: false },
    ],
  },
  {
    id: 2,
    title: "Các loại hình doanh nghiệp",
    lessons: [
      { id: 5, title: "Doanh nghiệp tư nhân", duration: "18:00", isPreview: false },
      { id: 6, title: "Công ty TNHH một thành viên", duration: "20:00", isPreview: false },
      { id: 7, title: "Công ty TNHH hai thành viên trở lên", duration: "22:00", isPreview: false },
      { id: 8, title: "Công ty cổ phần", duration: "25:00", isPreview: false },
      { id: 9, title: "Công ty hợp danh", duration: "15:00", isPreview: false },
    ],
  },
  {
    id: 3,
    title: "Thành lập và đăng ký doanh nghiệp",
    lessons: [
      { id: 10, title: "Điều kiện thành lập doanh nghiệp", duration: "14:00", isPreview: false },
      { id: 11, title: "Hồ sơ đăng ký doanh nghiệp", duration: "20:00", isPreview: false },
      { id: 12, title: "Quy trình đăng ký qua Cổng thông tin quốc gia", duration: "18:00", isPreview: false },
      { id: 13, title: "Thực hành: Soạn thảo hồ sơ đăng ký", duration: "30:00", isPreview: false },
    ],
  },
  {
    id: 4,
    title: "Quản trị doanh nghiệp",
    lessons: [
      { id: 14, title: "Cơ cấu tổ chức công ty TNHH", duration: "20:00", isPreview: false },
      { id: 15, title: "Cơ cấu tổ chức công ty cổ phần", duration: "25:00", isPreview: false },
      { id: 16, title: "Đại hội đồng cổ đông", duration: "22:00", isPreview: false },
      { id: 17, title: "Hội đồng quản trị và Ban kiểm soát", duration: "20:00", isPreview: false },
    ],
  },
];

export default function CourseDetailPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "curriculum" | "instructor" | "reviews">("overview");
  const [expandedModules, setExpandedModules] = useState<number[]>([1]);

  const toggleModule = (moduleId: number) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "đ";
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 pt-32 lg:pt-40">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
            alt="Course Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/85" />
        </div>

        <div className="container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Link href="/courses" className="text-gray-400 text-sm hover:text-accent">
                  Khóa học
                </Link>
                <span className="text-gray-500">/</span>
                <span className="text-accent text-sm">Luật Doanh nghiệp</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                {courseData.title}
              </h1>
              <p className="text-gray-300 text-lg mb-6">{courseData.subtitle}</p>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <span className="text-accent font-bold">{courseData.rating}</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < Math.floor(courseData.rating) ? "text-accent" : "text-gray-600"}`} fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-gray-400 text-sm">({courseData.reviewCount} đánh giá)</span>
                </div>
                <span className="text-gray-400 text-sm">{courseData.studentCount} học viên</span>
              </div>

              {/* Instructor Mini */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image src={courseData.instructor.avatar} alt={courseData.instructor.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{courseData.instructor.name}</p>
                  <p className="text-gray-400 text-xs">{courseData.instructor.title}</p>
                </div>
              </div>
            </div>

            {/* Right - Course Card */}
            <div className="lg:col-span-1">
              <div className="bg-primary-bg-light rounded-xl overflow-hidden shadow-xl sticky top-28">
                <div className="relative aspect-video">
                  <Image src={courseData.image} alt={courseData.title} fill className="object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-16 h-16 rounded-full bg-accent/90 hover:bg-accent flex items-center justify-center transition-colors">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-3xl font-bold text-accent">{formatPrice(courseData.price)}</span>
                    <span className="text-gray-500 line-through text-lg">{formatPrice(courseData.originalPrice)}</span>
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">-40%</span>
                  </div>

                  <button className="w-full bg-accent hover:bg-accent-light text-white py-3 rounded-lg font-semibold mb-3 transition-colors">
                    Đăng ký ngay
                  </button>
                

                  <p className="text-center text-gray-400 text-xs mt-3">Đảm bảo hoàn tiền trong 30 ngày</p>

                  <div className="mt-6 space-y-3">
                    <h4 className="text-white font-medium">Khóa học bao gồm:</h4>
                    <div className="flex items-center gap-3 text-gray-300 text-sm">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{courseData.duration} video bài giảng</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300 text-sm">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span>{courseData.lessonCount} bài học</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300 text-sm">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                      <span>Chứng nhận hoàn thành</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-300 text-sm">
                      <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      <span>Truy cập trọn đời</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12 bg-body-bg">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="flex gap-6 border-b border-gray-700 mb-8">
                {[
                  { key: "overview", label: "Tổng quan" },
                  { key: "curriculum", label: "Nội dung" },
                  { key: "instructor", label: "Giảng viên" },
                  { key: "reviews", label: "Đánh giá" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as typeof activeTab)}
                    className={`pb-4 text-sm font-medium transition-colors relative ${
                      activeTab === tab.key ? "text-accent" : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.key && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === "overview" && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Bạn sẽ học được gì?</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                    {courseData.whatYouLearn.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-300 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>

                  <h2 className="text-xl font-bold text-white mb-4">Mô tả khóa học</h2>
                  <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line mb-8">
                    {courseData.description}
                  </p>

                  <h2 className="text-xl font-bold text-white mb-4">Yêu cầu</h2>
                  <ul className="space-y-2">
                    {courseData.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-accent">•</span>
                        <span className="text-gray-300 text-sm">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "curriculum" && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Nội dung khóa học</h2>
                    <span className="text-gray-400 text-sm">{modules.length} chương • {courseData.lessonCount} bài học • {courseData.duration}</span>
                  </div>

                  <div className="space-y-3">
                    {modules.map((module) => (
                      <div key={module.id} className="border border-gray-700 rounded-lg overflow-hidden">
                        <button
                          onClick={() => toggleModule(module.id)}
                          className="w-full flex items-center justify-between p-4 bg-primary-bg-light hover:bg-gray-800 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <svg className={`w-5 h-5 text-gray-400 transition-transform ${expandedModules.includes(module.id) ? "rotate-90" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            <span className="text-white font-medium text-sm">{module.title}</span>
                          </div>
                          <span className="text-gray-400 text-xs">{module.lessons.length} bài học</span>
                        </button>

                        {expandedModules.includes(module.id) && (
                          <div className="divide-y divide-gray-800">
                            {module.lessons.map((lesson) => (
                              <div key={lesson.id} className="flex items-center justify-between p-4 pl-12 bg-body-bg">
                                <div className="flex items-center gap-3">
                                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  <span className="text-gray-300 text-sm">{lesson.title}</span>
                                  {lesson.isPreview && (
                                    <span className="text-accent text-xs border border-accent px-2 py-0.5 rounded">Xem thử</span>
                                  )}
                                </div>
                                <span className="text-gray-500 text-xs">{lesson.duration}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "instructor" && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Giảng viên</h2>
                  <div className="flex items-start gap-6">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden shrink-0">
                      <Image src={courseData.instructor.avatar} alt={courseData.instructor.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h3 className="text-accent text-lg font-semibold mb-1">{courseData.instructor.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{courseData.instructor.title}</p>
                      <p className="text-gray-300 text-sm leading-relaxed">{courseData.instructor.bio}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div>
                  <h2 className="text-xl font-bold text-white mb-6">Đánh giá từ học viên</h2>
                  <div className="flex items-center gap-8 mb-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-accent mb-2">{courseData.rating}</div>
                      <div className="flex justify-center mb-1">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                        ))}
                      </div>
                      <p className="text-gray-400 text-sm">{courseData.reviewCount} đánh giá</p>
                    </div>
                  </div>
                  <p className="text-gray-400 text-center">Chưa có đánh giá chi tiết.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
