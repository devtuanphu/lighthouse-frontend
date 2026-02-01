import Image from "next/image";

const upcomingCourses = [
  {
    id: 1,
    title: "Học về M&A từ A-Z",
    description: "Khóa học chuyên sâu về M&A (Mua bán và sáp nhập doanh nghiệp) dành cho luật sư và chuyên viên pháp lý.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80",
    launchDate: "Tháng 3, 2025",
    icon: "💼"
  },
  {
    id: 2,
    title: "Luật Môi trường",
    description: "Tìm hiểu quy định pháp luật về bảo vệ môi trường, đánh giá tác động môi trường và xử lý vi phạm.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80",
    launchDate: "Tháng 4, 2025",
    icon: "🌿"
  }
];

export default function LawyersUpcomingSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            CÁC KHÓA HỌC <span className="text-accent">SẮP RA MẮT</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {upcomingCourses.map((course) => (
            <div 
              key={course.id}
              className="flex gap-6 p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="shrink-0 w-20 h-20 rounded-xl bg-accent/10 flex items-center justify-center text-4xl">
                {course.icon}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full mb-3">
                  {course.launchDate}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-accent transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {course.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Notify Button */}
        <div className="text-center mt-10">
          <button className="px-8 py-3 border-2 border-accent text-accent rounded-full font-medium hover:bg-accent hover:text-white transition-all duration-300">
            ĐĂNG KÝ NHẬN THÔNG TIN
          </button>
        </div>
      </div>
    </section>
  );
}
