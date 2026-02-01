"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CountUp from "react-countup";

interface StatItem {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

const stats: StatItem[] = [
  { value: 2021, label: "THÀNH LẬP TỪ" },
  { value: 25000, prefix: "+", label: "TỪ TRONG TƯ LIỆU PHÁP LÝ" },
  { value: 100, prefix: "+", label: "CUỐN SÁCH HAY CHO SINH VIÊN LUẬT" },
  { value: 1000, prefix: "+", label: "LUẬN ÁN, LUẬN VĂN BÀI NGHIÊN CỨU PHÁP LÝ MIỄN PHÍ" },
  { value: 10, prefix: "+", label: "VIDEO HỮU ÍCH CHO SINH VIÊN LUẬT" },
  { value: 10000, prefix: "+", label: "NGƯỜI THEO DÕI TRÊN CÁC NỀN TẢNG MẠNG XÃ HỘI" },
];

export default function AboutStatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
          alt="Stats Background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div>
            <p className="text-gray-400 text-xs uppercase tracking-wider mb-2">
              LDM.COM ™2024 LDM. ALL RIGHTS RESERVED
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              MỌI HÀNH TRÌNH ĐỀU BẮT ĐẦU TỪ NHỮNG
              BƯỚC ĐI NHỎ NHẤT
            </h2>
            <p className="text-gray-400 text-xs uppercase tracking-wider">
              STARTING SMALL, STANDING TALL
            </p>
          </div>

          {/* Right Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-accent text-3xl md:text-4xl font-bold mb-1">
                  {isVisible ? (
                    <>
                      {stat.prefix}
                      <CountUp
                        start={0}
                        end={stat.value}
                        duration={2.5}
                        separator=","
                        delay={index * 0.1}
                      />
                      {stat.suffix}
                    </>
                  ) : (
                    <>
                      {stat.prefix}0{stat.suffix}
                    </>
                  )}
                </div>
                <p className="text-gray-400 text-xs uppercase leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
