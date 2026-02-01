export default function TermsPage() {
  return (
    <section className="py-20 lg:py-28 pt-32 lg:pt-40">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
            <span className="text-accent" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              Điều khoản
            </span>{" "}
            <span className="text-white" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              sử dụng (Terms of Use)
            </span>
          </h1>

          {/* Intro */}
          <div className="mb-12">
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Chào mừng bạn đến với LDM.COM. Bằng việc truy cập và sử dụng trang web này, bạn đồng ý tuân thủ và chịu ràng buộc 
              bởi các điều khoản và điều kiện sử dụng sau đây. Vui lòng đọc kỹ các điều khoản này trước khi sử dụng trang web.
            </p>
            <p className="text-gray-400 text-xs">
              Phiên bản cuối cùng cập nhật: ngày ... tháng ... năm 2024
            </p>
          </div>

          {/* Terms Sections */}
          <div className="space-y-12">
            {/* Section 1 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 1
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                1.1. CHẤP NHẬN ĐIỀU KHOẢN
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Bằng việc truy cập hoặc sử dụng trang web LDM.COM, bạn xác nhận rằng bạn đã đọc, hiểu và đồng ý bị ràng buộc bởi 
                các Điều khoản Sử dụng này. Nếu bạn không đồng ý với bất kỳ phần nào của các điều khoản này, bạn không được phép 
                sử dụng trang web.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Chúng tôi có quyền sửa đổi các điều khoản này bất cứ lúc nào mà không cần thông báo trước. Việc bạn tiếp tục sử 
                dụng trang web sau khi các thay đổi được đăng tải đồng nghĩa với việc bạn chấp nhận các điều khoản đã sửa đổi.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 2
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                2.1. QUYỀN SỬ DỤNG NỘI DUNG
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Tất cả nội dung trên trang web này, bao gồm nhưng không giới hạn ở văn bản, hình ảnh, đồ họa, logo, biểu tượng, 
                âm thanh, video, và phần mềm, đều là tài sản của LDM hoặc các nhà cung cấp nội dung của chúng tôi và được bảo vệ 
                bởi luật bản quyền Việt Nam và quốc tế.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Bạn được phép:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mb-4">
                <li>Xem và đọc nội dung cho mục đích cá nhân, phi thương mại</li>
                <li>Tải xuống các tài liệu được cung cấp miễn phí cho mục đích học tập cá nhân</li>
                <li>Chia sẻ liên kết đến nội dung trên trang web</li>
              </ul>
              <p className="text-gray-300 text-sm leading-relaxed">
                Bạn KHÔNG được phép:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mt-2">
                <li>Sao chép, phân phối, hoặc sử dụng nội dung cho mục đích thương mại mà không có sự cho phép bằng văn bản</li>
                <li>Sửa đổi hoặc tạo ra các tác phẩm phái sinh từ nội dung</li>
                <li>Xóa hoặc thay đổi các thông báo bản quyền trên nội dung</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 3
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                3.1. TÀI KHOẢN NGƯỜI DÙNG
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Khi tạo tài khoản trên trang web, bạn phải cung cấp thông tin chính xác, đầy đủ và cập nhật. Bạn có trách nhiệm:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mb-4">
                <li>Bảo mật thông tin đăng nhập của mình</li>
                <li>Chịu trách nhiệm cho tất cả hoạt động xảy ra dưới tài khoản của bạn</li>
                <li>Thông báo ngay cho chúng tôi về bất kỳ việc sử dụng trái phép tài khoản nào</li>
              </ul>
              <p className="text-gray-300 text-sm leading-relaxed">
                Chúng tôi có quyền đình chỉ hoặc chấm dứt tài khoản của bạn nếu phát hiện vi phạm các điều khoản này.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 4
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                4.1. NỘI DUNG DO NGƯỜI DÙNG TẠO
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Khi bạn gửi, đăng tải hoặc chia sẻ nội dung trên trang web (bình luận, bài viết đóng góp, v.v.), bạn:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mb-4">
                <li>Cam kết nội dung là của bạn hoặc bạn có quyền sử dụng và chia sẻ nội dung đó</li>
                <li>Cấp cho LDM quyền không độc quyền, miễn phí bản quyền để sử dụng, sao chép, và phân phối nội dung</li>
                <li>Chịu trách nhiệm về tính chính xác và tính hợp pháp của nội dung</li>
              </ul>
              <p className="text-gray-300 text-sm leading-relaxed">
                Chúng tôi có quyền xóa hoặc sửa đổi nội dung vi phạm các điều khoản này mà không cần thông báo trước.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 5
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                5.1. HÀNH VI BỊ CẤM
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Khi sử dụng trang web, bạn đồng ý không:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2">
                <li>Sử dụng trang web cho bất kỳ mục đích bất hợp pháp nào</li>
                <li>Đăng tải nội dung vi phạm quyền sở hữu trí tuệ của người khác</li>
                <li>Đăng tải nội dung khiêu dâm, bạo lực, phân biệt đối xử hoặc xúc phạm</li>
                <li>Cố gắng truy cập trái phép vào hệ thống hoặc dữ liệu của trang web</li>
                <li>Sử dụng bot, spider hoặc các công cụ tự động khác để thu thập dữ liệu</li>
                <li>Can thiệp vào hoạt động bình thường của trang web</li>
              </ul>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 6
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                6.1. GIỚI HẠN TRÁCH NHIỆM
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Nội dung trên trang web được cung cấp &quot;nguyên trạng&quot; và &quot;theo khả năng sẵn có&quot;. Chúng tôi không đảm bảo rằng:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mb-4">
                <li>Trang web sẽ hoạt động liên tục hoặc không có lỗi</li>
                <li>Tất cả thông tin trên trang web đều chính xác và cập nhật</li>
                <li>Nội dung pháp lý trên trang web thay thế cho tư vấn pháp lý chuyên nghiệp</li>
              </ul>
              <p className="text-gray-300 text-sm leading-relaxed">
                LDM không chịu trách nhiệm về bất kỳ thiệt hại trực tiếp, gián tiếp, ngẫu nhiên hoặc hậu quả nào phát sinh từ 
                việc sử dụng hoặc không thể sử dụng trang web.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 7
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                7.1. LUẬT ÁP DỤNG VÀ GIẢI QUYẾT TRANH CHẤP
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Các Điều khoản Sử dụng này được điều chỉnh và giải thích theo pháp luật Việt Nam. Mọi tranh chấp phát sinh từ 
                hoặc liên quan đến các điều khoản này sẽ được giải quyết tại tòa án có thẩm quyền tại Việt Nam.
              </p>
            </div>

            {/* Section 8 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 8
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                8.1. LIÊN HỆ
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Nếu bạn có bất kỳ câu hỏi nào về Điều khoản Sử dụng này, vui lòng liên hệ với chúng tôi:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2">
                <li>Email: contact@ldm-edu.com</li>
                <li>Địa chỉ: Đống Đa, Hà Nội</li>
                <li>Website: www.ldm.com</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
