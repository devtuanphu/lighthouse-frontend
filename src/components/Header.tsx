"use client";

import { useState, useEffect, useTransition } from "react";
import Image from "next/image";
import { Link, useRouter, usePathname } from "@/i18n/navigation";
import { useTranslations, useLocale } from "next-intl";

// Navigation keys that map to translation keys
const leftNavKeys = ["lawyers", "library", "connect", "documents"] as const;
const rightNavKeys = ["people", "opportunities", "about"] as const;

const navHrefs: Record<string, string> = {
  lawyers: "/lawyers",
  library: "/library",
  documents: "/documents",
  connect: "/connect",
  people: "/people",
  opportunities: "/opportunities",
  about: "/about",
};

// Dropdown component with hover (Desktop)
function NavDropdown({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 text-gray-300 hover:text-accent transition-colors text-sm font-medium tracking-wide uppercase">
        {label}
        <svg
          className="w-3 h-3 transition-transform group-hover:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown - shows on hover */}
      <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        <div className="bg-black/95 backdrop-blur-md rounded-lg shadow-xl overflow-hidden min-w-[250px] border border-gray-800">
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="block px-6 py-4 text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors text-base"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// Mobile Dropdown component (click to expand)
function MobileNavDropdown({
  label,
  items,
  isOpen,
  onToggle,
  onClose,
}: {
  label: string;
  items: { label: string; href: string }[];
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-gray-300 hover:text-accent transition-colors py-2 text-sm uppercase tracking-wide"
      >
        {label}
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="pl-4 border-l border-gray-700 ml-2 mt-2 space-y-2">
          {items.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={onClose}
              className="block text-gray-400 hover:text-white transition-colors py-2 text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const t = useTranslations("Header");
  const locale = useLocale();
  const [isPending, startTransition] = useTransition();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  // Dropdown items with i18n
  const libraryDropdown = [
    { label: t("libraryDropdown.eLibrary"), href: "/e-library" },
    { label: t("libraryDropdown.beyondBarBooks"), href: "/beyond-bar-books" },
    { label: t("libraryDropdown.contribute"), href: "/contribute" },
  ];

  const aboutDropdown = [
    { label: t("aboutDropdown.intro"), href: "/about" },
    { label: t("aboutDropdown.privacy"), href: "/privacy-policy" },
    { label: t("aboutDropdown.terms"), href: "/terms" },
    { label: t("aboutDropdown.contact"), href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: 'vi' | 'en') => {
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
    setIsLangMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileDropdown(null);
  };

  const toggleMobileDropdown = (key: string) => {
    setMobileDropdown(mobileDropdown === key ? null : key);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary-bg/95 backdrop-blur-md shadow-lg"
          : "bg-primary-bg"
      }`}
    >
      <div className="container">
        {/* Mobile Header - Logo left, Menu right */}
        <div className="lg:hidden flex items-center justify-between py-3">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Lighthouse Legal"
              width={50}
              height={50}
              className="w-12 h-12 object-contain"
            />
          </Link>

          <button
            className="p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop Header - Centered logo with nav on sides */}
        <div className="hidden lg:flex relative items-center justify-center py-4">
          {/* Left Nav - Desktop */}
          <nav className="flex items-center gap-6 absolute left-1/2 -translate-x-[calc(100%+60px)]">
            {leftNavKeys.map((key) => {
              if (key === "library") {
                return (
                  <NavDropdown
                    key={key}
                    label={t(key)}
                    items={libraryDropdown}
                  />
                );
              }
              return (
                <Link
                  key={key}
                  href={navHrefs[key]}
                  className="text-gray-300 hover:text-accent transition-colors text-sm font-medium tracking-wide uppercase"
                >
                  {t(key)}
                </Link>
              );
            })}
          </nav>

          {/* Logo - Center */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="Lighthouse Legal"
              width={100}
              height={100}
              className="w-20 h-20 object-contain"
            />
          </Link>

          {/* Right Nav + Language Switcher - Desktop */}
          <div className="flex items-center gap-6 absolute left-1/2 translate-x-[60px]">
            {rightNavKeys.map((key) => {
              if (key === "about") {
                return (
                  <NavDropdown
                    key={key}
                    label={t(key)}
                    items={aboutDropdown}
                  />
                );
              }
              return (
                <Link
                  key={key}
                  href={navHrefs[key]}
                  className="text-gray-300 hover:text-accent transition-colors text-sm font-medium tracking-wide uppercase"
                >
                  {t(key)}
                </Link>
              );
            })}

            {/* Language Switcher */}
            <div className="relative ml-2">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1.5 text-gray-300 hover:text-accent transition-colors text-sm font-medium uppercase"
                disabled={isPending}
              >
                <span>{locale === "vi" ? "🇻🇳" : "🇬🇧"}</span>
                <span>{locale === "vi" ? "VI" : "EN"}</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isLangMenuOpen && (
                <div className="absolute top-full right-0 mt-2 bg-primary-bg border border-gray-700 rounded-lg shadow-lg overflow-hidden min-w-[100px] z-50">
                  <button
                    onClick={() => switchLocale("vi")}
                    className={`w-full px-4 py-2 text-sm text-left hover:bg-gray-800 transition-colors flex items-center gap-2 ${
                      locale === "vi" ? "text-accent" : "text-gray-300"
                    }`}
                  >
                    🇻🇳 VI
                  </button>
                  <button
                    onClick={() => switchLocale("en")}
                    className={`w-full px-4 py-2 text-sm text-left hover:bg-gray-800 transition-colors flex items-center gap-2 ${
                      locale === "en" ? "text-accent" : "text-gray-300"
                    }`}
                  >
                    🇬🇧 EN
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-700">
            <div className="flex flex-col gap-2">
              {[...leftNavKeys, ...rightNavKeys].map((key) => {
                // LIBRARY with dropdown
                if (key === "library") {
                  return (
                    <MobileNavDropdown
                      key={key}
                      label={t(key)}
                      items={libraryDropdown}
                      isOpen={mobileDropdown === "library"}
                      onToggle={() => toggleMobileDropdown("library")}
                      onClose={closeMobileMenu}
                    />
                  );
                }
                // ABOUT with dropdown
                if (key === "about") {
                  return (
                    <MobileNavDropdown
                      key={key}
                      label={t(key)}
                      items={aboutDropdown}
                      isOpen={mobileDropdown === "about"}
                      onToggle={() => toggleMobileDropdown("about")}
                      onClose={closeMobileMenu}
                    />
                  );
                }
                return (
                  <Link
                    key={key}
                    href={navHrefs[key]}
                    className="text-gray-300 hover:text-accent transition-colors py-2 text-sm uppercase tracking-wide"
                    onClick={closeMobileMenu}
                  >
                    {t(key)}
                  </Link>
                );
              })}

              {/* Mobile Language Switcher */}
              <div className="flex gap-4 pt-4 mt-2 border-t border-gray-700">
                <button
                  onClick={() => switchLocale("vi")}
                  className={`text-sm font-medium ${locale === "vi" ? "text-accent" : "text-gray-300"}`}
                  disabled={isPending}
                >
                  🇻🇳 Tiếng Việt
                </button>
                <button
                  onClick={() => switchLocale("en")}
                  className={`text-sm font-medium ${locale === "en" ? "text-accent" : "text-gray-300"}`}
                  disabled={isPending}
                >
                  🇬🇧 English
                </button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
