import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NextTopLoader from "nextjs-toploader";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lighthouse Legal | Dẫn lối pháp lý - Vững bước tương lai",
  description: "Công ty Luật Lighthouse Legal - Tư vấn pháp lý chuyên nghiệp cho doanh nghiệp và cá nhân. Dịch vụ: Tư vấn doanh nghiệp, Sở hữu trí tuệ, Bất động sản, Tranh tụng.",
  keywords: "luật sư, tư vấn pháp lý, lighthouse legal, công ty luật, doanh nghiệp",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  
  // Validate that the incoming locale is valid
  if (!routing.locales.includes(locale as 'vi' | 'en')) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased`}
      >
        <NextTopLoader 
          color="#D4A84B"
          height={3}
          showSpinner={false}
        />
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="min-h-screen bg-body-bg">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
