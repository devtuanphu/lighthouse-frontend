"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContributePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    documentName: "",
    additionalNotes: "",
    agreeToTerms: false,
  });
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData, file);
  };

  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6">
            <span className="text-accent" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              ĐÓNG GÓP
            </span>{" "}
            <span className="text-white" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              BÀI VIẾT
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Chúng mình luôn chào đón những bài viết từ sinh viên, cá nhân, tổ chức về những vấn đề pháp lý được quan
            tâm. Mọi bài viết sẽ được công khai tác giả và bảo mật theo Chính sách bảo mật.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white text-sm mb-2">
                  Họ tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Điền tên của bạn"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-white text-sm mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="text-sm text-gray-400">
              Bằng việc nhấp vào ô Gửi tài liệu, bạn đã đọc, hiểu rõ và đồng ý với{" "}
              <Link href="/terms" className="text-accent hover:underline">
                Chính Sách Sử Dụng
              </Link>{" "}
              (Chính Sách Sử Dụng - LDM) và{" "}
              <Link href="/privacy-policy" className="text-accent hover:underline">
                Chính Sách Quyền Riêng Tư
              </Link>{" "}
              (Chính Sách Bảo Mật - LDM) của chúng tôi.
            </div>

            {/* Checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="agreeTerms"
                checked={formData.agreeToTerms}
                onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                className="mt-1 w-4 h-4 accent-accent"
                required
              />
              <label htmlFor="agreeTerms" className="text-accent text-sm font-medium">
                Đã đọc và đồng ý cung cấp tài liệu
              </label>
            </div>

            {/* Document Name and File Upload Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white text-sm mb-2">
                  Tên tài liệu <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.documentName}
                  onChange={(e) => setFormData({ ...formData, documentName: e.target.value })}
                  className="w-full bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-accent focus:outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-white text-sm mb-2">
                  Tải lên tài liệu của bạn:
                </label>
                <div className="flex items-center gap-3">
                  <label className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2.5 rounded cursor-pointer transition-colors text-sm">
                    Choose File
                    <input
                      type="file"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.txt"
                    />
                  </label>
                  <span className="text-gray-400 text-sm">
                    {file ? file.name : "No file chosen"}
                  </span>
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <label className="block text-white text-sm mb-2">
                Câu hỏi/ yêu cầu thêm:
              </label>
              <textarea
                value={formData.additionalNotes}
                onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                rows={4}
                className="w-full bg-transparent border border-gray-600 rounded px-4 py-3 text-white placeholder-gray-500 focus:border-accent focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-accent hover:bg-accent-light text-white font-medium py-4 rounded transition-colors uppercase tracking-wider"
            >
              GỬI TÀI LIỆU
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
