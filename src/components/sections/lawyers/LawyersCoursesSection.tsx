"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const categories = ["Tất cả", "Kỹ năng", "Chuyên môn", "Ngoại ngữ", "Thực hành"];

const courses = [
  {
    id: 1,
    slug: "ky-nang-hanh-luat-can-ban",
    title: "Kỹ năng hành luật căn bản",
    category: "Kỹ năng",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80",
    instructor: "TS. Nguyễn Văn A",
    duration: "20 giờ",
    students: 150,
    price: "2.500.000đ",
    badge: "Hot"
  },
  {
    id: 2,
    slug: "luat-doanh-nghiep-nang-cao",
    title: "Luật Doanh nghiệp nâng cao",
    category: "Chuyên môn",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    instructor: "ThS. Trần Thị B",
    duration: "30 giờ",
    students: 89,
    price: "3.200.000đ",
    badge: null
  },
  {
    id: 3,
    slug: "tu-van-hop-dong-thuong-mai",
    title: "Tư vấn hợp đồng thương mại",
    category: "Chuyên môn",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    instructor: "LS. Lê Văn C",
    duration: "25 giờ",
    students: 120,
    price: "2.800.000đ",
    badge: "Mới"
  },
  {
    id: 4,
    slug: "tieng-anh-phap-ly",
    title: "Tiếng Anh pháp lý",
    category: "Ngoại ngữ",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    instructor: "ThS. Phạm D",
    duration: "40 giờ",
    students: 200,
    price: "3.500.000đ",
    badge: null
  },
  {
    id: 5,
    slug: "thuc-hanh-tranh-tung-tai-toa",
    title: "Thực hành tranh tụng tại tòa",
    category: "Thực hành",
    image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=400&q=80",
    instructor: "LS. Hoàng E",
    duration: "35 giờ",
    students: 75,
    price: "4.000.000đ",
    badge: "Hot"
  },
  {
    id: 6,
    slug: "luat-so-huu-tri-tue",
    title: "Luật Sở hữu trí tuệ",
    category: "Chuyên môn",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&q=80",
    instructor: "TS. Ngô F",
    duration: "28 giờ",
    students: 95,
    price: "3.000.000đ",
    badge: null
  }
];

export default function LawyersCoursesSection() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");

  const filteredCourses = activeCategory === "Tất cả" 
    ? courses 
    : courses.filter(c => c.category === activeCategory);

  return (
    <section id="courses" className="py-16 lg:py-24 bg-gray-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            CÁC KHÓA HỌC <span className="text-accent">ĐANG CÓ</span>
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-accent text-white"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-accent hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <Link 
              key={course.id}
              href={`/courses/${course.slug}`}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group block"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {course.badge && (
                  <div className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                    {course.badge}
                  </div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-medium px-3 py-1 rounded-full">
                  {course.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-accent transition-colors">
                  {course.title}
                </h3>
                
                <p className="text-gray-500 text-sm mb-4">
                  {course.instructor}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {course.students} học viên
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xl font-bold text-accent">
                    {course.price}
                  </span>
                  <span className="px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    Xem chi tiết
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-secondary">
            Xem tất cả khóa học
          </button>
        </div>
      </div>
    </section>
  );
}
