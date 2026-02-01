"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Học online có hiệu quả không?",
    answer: `Các khóa học trực tuyến tại e-learning.edu.vn mang tính thực tiễn cao, có thể áp dụng ngay:
    
• Khi học online tại lawmaster.ldm-edu.com, bạn sẽ:
  - Tiết kiệm và linh hoạt về thời gian.
  - Tiết kiệm chi phí và công sức.
  - Không bị giới hạn không gian và thời gian.
  - Lưu trữ bài học để dễ dàng ôn tập lại.
  - Dễ dàng kết nối và tương tác giữa học viên và giáo viên.`,
  },
  {
    question: "Làm sao để đăng ký và đăng nhập vào lawmaster.ldm-edu.com?",
    answer: "Bạn có thể đăng ký tài khoản bằng cách truy cập lawmaster.ldm-edu.com và nhấn vào nút 'Đăng ký'. Điền đầy đủ thông tin và xác nhận email để hoàn tất đăng ký.",
  },
  {
    question: "Làm thế nào để mua khóa học tại LawMaster?",
    answer: "Sau khi đăng nhập, bạn có thể chọn khóa học mong muốn và nhấn 'Mua ngay'. Hệ thống sẽ hướng dẫn bạn qua các bước thanh toán an toàn và tiện lợi.",
  },
  {
    question: "Tôi có thể truy cập vào nội dung khóa học trong bao lâu?",
    answer: "Sau khi mua khóa học, bạn sẽ có quyền truy cập vĩnh viễn vào nội dung khóa học. Bạn có thể học lại bất cứ lúc nào.",
  },
  {
    question: "Các bài giảng trên lawmaster.ldm-edu.com có cho xem thử không?",
    answer: "Có, hầu hết các khóa học đều có bài giảng xem thử miễn phí để bạn có thể đánh giá chất lượng trước khi mua.",
  },
  {
    question: "Sau khi hoàn thành khóa học, tôi có được cấp chứng nhận không?",
    answer: "Có, khi hoàn thành khóa học, bạn sẽ nhận được chứng nhận điện tử có thể tải về và in ra.",
  },
  {
    question: "Có thể tải khóa học về máy được không?",
    answer: "Hiện tại, các khóa học chỉ có thể xem trực tuyến trên nền tảng để đảm bảo bản quyền nội dung.",
  },
  {
    question: "Có được giao tiếp trực tiếp với giảng viên không?",
    answer: "Có, bạn có thể đặt câu hỏi trực tiếp cho giảng viên qua phần bình luận của mỗi bài học hoặc qua hệ thống tin nhắn.",
  },
];

export default function ContactPage() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.");
  };

  return (
    <>
      {/* Map Section */}
      <section className="pt-20">
        <div className="w-full h-[400px] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.096949278389!2d105.8190141!3d21.028511!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab4cd0c66f11%3A0x2d772144a9f42b42!2zxJDhu5FuZyDEkGEsIEjDoCBO4buZaSwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="LDM Location"
          />
        </div>
      </section>

      {/* Contact & FAQ Section */}
      <section className="py-16 bg-body-bg">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left Column - Contact Info & Form */}
            <div>
              {/* Contact Info */}
              <div className="mb-10">
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">
                  LIÊN HỆ CHÚNG TÔI
                </p>
                <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                  LDM (Legal de Minimis)
                </h2>
                
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-accent mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                    <span className="text-gray-300 text-sm">Đống Đa, Hà Nội</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-accent shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                    <Link href="mailto:contact@ldm-edu.com" className="text-gray-300 text-sm hover:text-accent transition-colors">
                      contact@ldm-edu.com
                    </Link>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-accent shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    <Link href="#" className="text-gray-300 text-sm hover:text-accent transition-colors">
                      Facebook
                    </Link>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">
                  HOẶC LIÊN HỆ QUA FORM
                </p>
                <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                  NẾU CÓ BẤT KỲ CÂU HỎI NÀO
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Họ Tên"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-primary-bg-light border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-primary-bg-light border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                  <textarea
                    placeholder="Tin nhắn"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-primary-bg-light border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors resize-none"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-accent hover:bg-accent-light text-white px-8 py-3 rounded-lg font-medium transition-colors"
                  >
                    Gửi
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column - FAQ */}
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">
                THÔNG TIN THÊM
              </p>
              <h2 className="text-2xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                CÁC CÂU HỎI THƯỜNG GẶP
              </h2>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div key={index} className="border-b border-gray-800">
                    <button
                      onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                      className="w-full flex items-center justify-between py-4 text-left"
                    >
                      <span className={`text-sm font-medium ${openFAQ === index ? "text-accent" : "text-gray-300"}`}>
                        {faq.question}
                      </span>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform ${openFAQ === index ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {openFAQ === index && (
                      <div className="pb-4">
                        <p className="text-gray-400 text-sm whitespace-pre-line leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
