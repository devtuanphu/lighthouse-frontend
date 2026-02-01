import Image from "next/image";

const instructors = [
  {
    id: 1,
    name: "TS. Nguyễn Văn Minh",
    title: "Giảng viên Luật Kinh doanh",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80",
    specialization: "Luật Doanh nghiệp"
  },
  {
    id: 2,
    name: "ThS. Trần Thị Hương",
    title: "Luật sư Sở hữu trí tuệ",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80",
    specialization: "Sở hữu trí tuệ"
  },
  {
    id: 3,
    name: "TS. Nguyễn Thị Mai",
    title: "Thẩm phán Tòa án nhân dân",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80",
    specialization: "Tranh tụng"
  },
  {
    id: 4,
    name: "LS. Hoàng Văn Đức",
    title: "Luật sư Senior Partner",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
    specialization: "Bất động sản"
  }
];

export default function LawyersInstructorsSection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-900">
      <div className="container">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            GIẢNG VIÊN <span className="text-accent">HÀNG ĐẦU</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Đội ngũ giảng viên là các luật sư, thẩm phán và chuyên gia pháp lý 
            có nhiều năm kinh nghiệm thực tiễn.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((instructor) => (
            <div 
              key={instructor.id}
              className="text-center group"
            >
              {/* Avatar */}
              <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-accent/30 group-hover:border-accent transition-all duration-300">
                <Image
                  src={instructor.image}
                  alt={instructor.name}
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-lg font-semibold text-white mb-1">
                {instructor.name}
              </h3>
              <p className="text-accent text-sm mb-2">
                {instructor.specialization}
              </p>
              <p className="text-gray-500 text-xs">
                {instructor.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
