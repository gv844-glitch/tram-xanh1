import React from 'react';
import { X, Leaf, Mail, ShieldCheck, FileText, Info } from 'lucide-react';

interface StaticPagesModalProps {
  title: string | null;
  onClose: () => void;
}

export const StaticPagesModal: React.FC<StaticPagesModalProps> = ({ title, onClose }) => {
  if (!title) return null;

  const getContent = () => {
    switch (title) {
      case 'Giới thiệu':
        return (
          <div className="space-y-4 text-sm text-gray-700 leading-relaxed font-light">
            <div className="flex items-center gap-2 text-[#2C3E2D] font-serif text-xl font-bold pb-2 border-b border-[#EAE3D2]">
              <Leaf className="w-5 h-5 text-[#8DA399]" />
              Về Trạm Xanh Magazine
            </div>
            <p className="font-normal text-base text-[#2C3E2D]">
              <strong>Trạm Xanh</strong> là tạp chí điện tử phi lợi nhuận hướng tới cộng đồng yêu thiên nhiên, kiến tạo lối sống bền vững và phát triển thói quen xanh cho mỗi gia đình Việt Nam.
            </p>
            <p>
              Với khẩu hiệu <em>"Điểm dừng để hiểu hơn, sống xanh hơn"</em>, chúng tôi tin rằng sự hiểu biết sâu sắc về thiên nhiên là nền tảng bền vững nhất cho tinh thần trách nhiệm và lòng yêu quý hành tinh.
            </p>
            <div className="p-4 bg-[#F1EDE4] rounded-lg border-l-4 border-[#2C3E2D] space-y-1">
              <h4 className="font-bold text-xs text-[#2C3E2D] uppercase tracking-wider">Sứ mệnh của chúng tôi:</h4>
              <ul className="list-disc list-inside text-xs space-y-1 text-[#2C3E2D]">
                <li>Làm phổ quát kiến thức khoa học môi trường bằng ngôn ngữ bình dị, dễ hiểu.</li>
                <li>Cung cấp cẩm nang sống xanh thực tiễn, áp dụng ngay trong đời sống hàng ngày.</li>
                <li>Ứng dụng công nghệ AI trợ lý thông minh giải đáp mọi thắc mắc sống xanh.</li>
              </ul>
            </div>
          </div>
        );

      case 'Liên hệ':
        return (
          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <div className="flex items-center gap-2 text-[#2C3E2D] font-serif text-xl font-bold pb-2 border-b border-[#EAE3D2]">
              <Mail className="w-5 h-5 text-[#8DA399]" />
              Liên hệ Tòa soạn Trạm Xanh
            </div>
            <p>
              Chúng tôi luôn hoan nghênh mọi ý kiến đóng góp, bài viết cộng tác từ các chuyên gia, nhà nghiên cứu và bạn đọc yêu môi trường trên toàn quốc.
            </p>
            <div className="space-y-2 text-xs font-medium bg-[#F5F2EA] p-4 rounded border border-[#EAE3D2]">
              <p>📍 <strong>Địa chỉ tòa soạn:</strong> Quận 1, Thành phố Hồ Chí Minh, Việt Nam</p>
              <p>📧 <strong>Email gửi bài viết & hợp tác:</strong> toasoan@tramxanh.vn</p>
              <p>🌐 <strong>Trợ lý AI hỗ trợ 24/7:</strong> Tích hợp trực tiếp tại tab AI Trạm Xanh</p>
            </div>
          </div>
        );

      case 'Chính sách':
        return (
          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <div className="flex items-center gap-2 text-[#2C3E2D] font-serif text-xl font-bold pb-2 border-b border-[#EAE3D2]">
              <ShieldCheck className="w-5 h-5 text-[#8DA399]" />
              Chính sách Bảo mật Thông tin
            </div>
            <p>
              Tạp chí Trạm Xanh cam kết bảo vệ tuyệt đối quyền riêng tư và thông tin cá nhân của độc giả khi trải nghiệm ứng dụng.
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs">
              <li>Chúng tôi không thu thập thông tin định danh cá nhân ngoại trừ email đăng ký bản tin tự nguyện.</li>
              <li>Mọi dữ liệu tìm kiếm và bài viết đã lưu đều được lưu trữ hoàn toàn cục bộ trên trình duyệt thiết bị của bạn.</li>
              <li>Các đoạn tương tác với AI Trạm Xanh được bảo mật và chỉ sử dụng cho mục đích phản hồi trực tiếp câu hỏi.</li>
            </ul>
          </div>
        );

      case 'Điều khoản':
      default:
        return (
          <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
            <div className="flex items-center gap-2 text-[#2C3E2D] font-serif text-xl font-bold pb-2 border-b border-[#EAE3D2]">
              <FileText className="w-5 h-5 text-[#8DA399]" />
              Điều khoản Sử dụng
            </div>
            <p>
              Tất cả các bài viết, hình ảnh và cẩm nang trên Trạm Xanh được biên soạn dựa trên tài liệu khoa học chuẩn xác và kinh nghiệm thực tiễn.
            </p>
            <ul className="list-disc list-inside space-y-2 text-xs">
              <li>Bạn đọc được tự do chia sẻ, trích dẫn nội dung với mục đích phi thương mại và ghi rõ nguồn từ Trạm Xanh.</li>
              <li>Thông tin từ Trợ lý AI Trạm Xanh mang tính chất tư vấn kiến thức tham khảo cộng đồng.</li>
            </ul>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FDFCF8] border border-[#EAE3D2] rounded-xl shadow-2xl w-full max-w-xl p-6 relative space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-700 rounded hover:bg-[#F5F2EA]"
        >
          <X className="w-5 h-5" />
        </button>

        {getContent()}

        <div className="pt-4 border-t border-[#EAE3D2] text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#2C3E2D] text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-[#3A4F3B]"
          >
            Đã hiểu & Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
