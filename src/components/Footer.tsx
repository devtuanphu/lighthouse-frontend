import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Giới thiệu", href: "#about" },
  { label: "Dịch vụ", href: "#services" },
  { label: "Bài viết", href: "#articles" },
  { label: "Đội ngũ", href: "#team" },
];

const policies = [
  { label: "Chính sách bảo mật", href: "/chinh-sach-bao-mat" },
  { label: "Điều khoản sử dụng", href: "/dieu-khoan-su-dung" },
  { label: "Quy trình làm việc", href: "/quy-trinh-lam-viec" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Zalo",
    href: "https://zalo.me",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 17.703c-.063.16-.195.27-.36.297a.407.407 0 01-.42-.18c-.21-.315-.63-.99-1.05-1.68h-4.83c-.735 0-1.26-.105-1.59-.315-.33-.21-.495-.555-.495-1.035V9.42c0-.36.12-.645.36-.855.24-.21.57-.315.99-.315h5.19c.42 0 .75.105.99.315.24.21.36.495.36.855v5.37c0 .42-.12.735-.36.945-.24.21-.57.315-.99.315h-.315l.52.848c.17.27.21.58.105.855z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="pt-16 lg:pt-24 bg-primary-bg border-t border-white/10">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Info */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/images/logo.png"
                alt="Lighthouse Legal"
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <span className="font-semibold text-lg text-[var(--text-primary)]">
                Lighthouse Legal
              </span>
            </Link>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-4">
              Dẫn lối pháp lý - Vững bước tương lai. Chúng tôi cam kết mang đến
              dịch vụ tư vấn pháp lý chuyên nghiệp và tận tâm.
            </p>
            <div className="space-y-2 text-sm text-[var(--text-muted)]">
              <p className="flex items-start gap-2">
                <span className="text-[var(--accent-light)]">📍</span>
                123 Đường ABC, Quận 1, TP.HCM
              </p>
              <p className="flex items-start gap-2">
                <span className="text-[var(--accent-light)]">📞</span>
                0123 456 789
              </p>
              <p className="flex items-start gap-2">
                <span className="text-[var(--accent-light)]">✉️</span>
                contact@lighthouse-legal.vn
              </p>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold text-[var(--text-primary)] mb-6">
              Liên kết nhanh
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-muted)] hover:text-[var(--accent-light)] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Policies */}
          <div>
            <h4 className="font-semibold text-[var(--text-primary)] mb-6">
              Chính sách
            </h4>
            <ul className="space-y-3">
              {policies.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-muted)] hover:text-[var(--accent-light)] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="font-semibold text-[var(--text-primary)] mb-6">
              Kết nối với chúng tôi
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[var(--primary-bg-light)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-light)] hover:border-[var(--accent)] transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <p className="text-[var(--text-muted)] text-sm mt-6">
              Theo dõi chúng tôi để cập nhật tin tức pháp luật mới nhất.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--border)] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--text-muted)] text-sm">
            © 2025 Lighthouse Legal. All rights reserved.
          </p>
          <p className="text-[var(--text-muted)] text-sm">
            Thiết kế bởi{" "}
            <span className="text-[var(--accent-light)]">Lighthouse Team</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
