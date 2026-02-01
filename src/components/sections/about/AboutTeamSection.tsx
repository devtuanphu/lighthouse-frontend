import Image from "next/image";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
}

const executives: TeamMember[] = [
  {
    id: 1,
    name: "Lê Nguyễn Hải Bình",
    role: "Founder & Chief Executive",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    id: 2,
    name: "Lương Ngọc Thinh",
    role: "Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80",
  },
  {
    id: 3,
    name: "Nguyễn Thành Linh",
    role: "Manager",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&q=80",
  },
  {
    id: 4,
    name: "Bùi Quang Tuấn",
    role: "Manager",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&q=80",
  },
];

export default function AboutTeamSection() {
  return (
    <section className="py-16 bg-body-bg">
      <div className="container">
        {/* Section Title */}
        <div className="text-center mb-12">
          <p className="text-gray-400 text-sm mb-2">Giới thiệu về</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            <span style={{ fontFamily: 'var(--font-playfair), serif' }}>Đội ngũ điều hành </span>
            <span className="text-accent" style={{ fontFamily: 'var(--font-playfair), serif' }}>của LDM</span>
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {executives.map((member) => (
            <div key={member.id} className="text-center group">
              {/* Avatar */}
              <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-2 border-gray-700 group-hover:border-accent transition-colors">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              
              {/* Info */}
              <h3 className="text-white text-sm font-semibold mb-1">
                {member.name}
              </h3>
              <p className="text-gray-400 text-xs italic">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
