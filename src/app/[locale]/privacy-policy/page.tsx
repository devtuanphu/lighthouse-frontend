export default function PrivacyPolicyPage() {
  return (
    <section className="py-20 lg:py-28 pt-32 lg:pt-40">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
            <span className="text-accent" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              Chính sách
            </span>{" "}
            <span className="text-white" style={{ fontFamily: 'var(--font-playfair), serif' }}>
              Quyền Riêng Tư (Privacy Policy)
            </span>
          </h1>

          {/* Intro */}
          <div className="mb-12">
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              LDM.COM cam kết bảo vệ quyền riêng tư và thông tin cá nhân của bạn. Chính sách Quyền Riêng Tư này giải thích cách
              chúng tôi thu thập, sử dụng, tiết lộ và bảo vệ thông tin của bạn khi bạn sử dụng trang web của chúng tôi.
            </p>
            <p className="text-gray-400 text-xs">
              Phiên bản cuối cùng cập nhật: ngày ... tháng ... năm 2024
            </p>
          </div>

          {/* Policy Sections */}
          <div className="space-y-12">
            {/* Section 1 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 1
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                1.1. CHÍNH SÁCH VỀ VIỆC THU THẬP THÔNG TIN TỪ NGƯỜI DÙNG
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Chúng tôi thu thập thông tin cá nhân mà bạn tự nguyện cung cấp cho chúng tôi khi bạn đăng ký trên trang web, 
                điền vào các biểu mẫu, hoặc liên hệ với chúng tôi. Thông tin này có thể bao gồm:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mb-4">
                <li>Họ tên, địa chỉ email</li>
                <li>Số điện thoại (nếu cung cấp)</li>
                <li>Thông tin về trường học, khóa học (đối với sinh viên)</li>
                <li>Các thông tin khác bạn tự nguyện cung cấp</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 2
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                2.1. CHÍNH SÁCH SỬ DỤNG THÔNG TIN THU THẬP
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Chúng tôi sử dụng thông tin thu thập được để:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mb-4">
                <li>Cung cấp, vận hành và duy trì trang web của chúng tôi</li>
                <li>Cải thiện, cá nhân hóa và mở rộng trang web</li>
                <li>Hiểu và phân tích cách bạn sử dụng trang web</li>
                <li>Phát triển các sản phẩm, dịch vụ mới</li>
                <li>Giao tiếp với bạn, bao gồm cả việc gửi bản tin và thông tin khác</li>
                <li>Gửi email cho bạn về các cập nhật, sự kiện hoặc thông tin liên quan</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 3
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                3.1. CHÍNH SÁCH BẢO MẬT THÔNG TIN
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Chúng tôi sử dụng các biện pháp bảo mật hành chính, kỹ thuật và vật lý để bảo vệ thông tin cá nhân của bạn. 
                Tuy nhiên, không có phương thức truyền tải qua Internet hoặc phương thức lưu trữ điện tử nào là an toàn 100%.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Chúng tôi cam kết không bán, trao đổi hoặc chuyển giao thông tin cá nhân của bạn cho bên thứ ba mà không có sự 
                đồng ý của bạn, ngoại trừ các trường hợp được quy định trong chính sách này hoặc theo yêu cầu của pháp luật.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 4
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                4.1. QUYỀN CỦA NGƯỜI DÙNG
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Bạn có quyền:
              </p>
              <ul className="text-gray-300 text-sm leading-relaxed list-disc list-inside space-y-2 mb-4">
                <li>Truy cập và nhận bản sao thông tin cá nhân của bạn</li>
                <li>Yêu cầu chỉnh sửa thông tin không chính xác</li>
                <li>Yêu cầu xóa thông tin cá nhân của bạn</li>
                <li>Phản đối việc xử lý thông tin cá nhân</li>
                <li>Rút lại sự đồng ý của bạn bất cứ lúc nào</li>
              </ul>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 5
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                5.1. COOKIES VÀ CÔNG NGHỆ THEO DÕI
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Chúng tôi sử dụng cookies và các công nghệ theo dõi tương tự để theo dõi hoạt động trên trang web và lưu trữ 
                một số thông tin nhất định. Cookies là các tệp có lượng dữ liệu nhỏ có thể bao gồm một mã định danh duy nhất ẩn danh.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Bạn có thể hướng dẫn trình duyệt của mình từ chối tất cả cookies hoặc thông báo khi cookie được gửi. Tuy nhiên, 
                nếu bạn không chấp nhận cookies, bạn có thể không sử dụng được một số phần của trang web.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 6
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                6.1. LIÊN KẾT ĐẾN CÁC TRANG WEB KHÁC
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Trang web của chúng tôi có thể chứa các liên kết đến các trang web khác không do chúng tôi vận hành. Nếu bạn 
                nhấp vào liên kết của bên thứ ba, bạn sẽ được chuyển đến trang web của bên thứ ba đó. Chúng tôi khuyến khích 
                bạn xem xét Chính sách Quyền Riêng Tư của mỗi trang web bạn truy cập. Chúng tôi không kiểm soát và không chịu 
                trách nhiệm về nội dung, chính sách quyền riêng tư hoặc thực tiễn của bất kỳ trang web hoặc dịch vụ của bên thứ ba nào.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-accent text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                MỤC 7
              </h2>
              <h3 className="text-white text-xl font-semibold mb-4" style={{ fontFamily: 'var(--font-playfair), serif' }}>
                7.1. THAY ĐỔI CHÍNH SÁCH
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Chúng tôi có thể cập nhật Chính sách Quyền Riêng Tư của mình theo thời gian. Chúng tôi sẽ thông báo cho bạn 
                về bất kỳ thay đổi nào bằng cách đăng Chính sách Quyền Riêng Tư mới trên trang này và cập nhật ngày &quot;Ngày có 
                hiệu lực&quot; ở đầu Chính sách Quyền Riêng Tư này.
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
                Nếu bạn có bất kỳ câu hỏi nào về Chính sách Quyền Riêng Tư này, vui lòng liên hệ với chúng tôi:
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
