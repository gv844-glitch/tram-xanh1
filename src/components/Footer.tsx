import React, { useState } from 'react';
import { Leaf, Mail, CheckCircle2, Heart } from 'lucide-react';

interface FooterProps {
  onOpenStaticModal: (title: string) => void;
  onNavigateAi: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenStaticModal, onNavigateAi }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#2C3E2D] text-[#FDFCF8] border-t border-[#3A4F3B] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#3A4F3B]">
          
          {/* Brand Info (4 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-serif font-black text-3xl tracking-tight text-[#FDFCF8]">
                TRẠM XANH
              </span>
              <Leaf className="w-5 h-5 text-[#8DA399]" />
            </div>
            <p className="text-xs uppercase tracking-widest text-[#8DA399] font-semibold">
              "Điểm dừng để hiểu hơn, sống xanh hơn."
            </p>
            <p className="text-sm text-[#FDFCF8]/80 leading-relaxed max-w-sm font-light">
              Tạp chí điện tử Trạm Xanh chia sẻ kiến thức khoa học môi trường, cẩm nang sống bền vững và ứng dụng công nghệ AI hỗ trợ cộng đồng yêu thiên nhiên tại Việt Nam.
            </p>
            <div className="pt-2">
              <button
                onClick={onNavigateAi}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#8DA399] text-[#2C3E2D] rounded-md text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                Hỏi AI Trạm Xanh ngay &rarr;
              </button>
            </div>
          </div>

          {/* Useful Navigation Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#8DA399] pb-2 border-b border-[#3A4F3B]">
              Thông tin & Pháp lý
            </h4>
            <ul className="space-y-2 text-xs font-medium text-[#FDFCF8]/80">
              <li>
                <button 
                  onClick={() => onOpenStaticModal('Giới thiệu')} 
                  className="hover:text-white transition-colors text-left"
                >
                  Giới thiệu về Trạm Xanh
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenStaticModal('Liên hệ')} 
                  className="hover:text-white transition-colors text-left"
                >
                  Liên hệ Tòa soạn & Hợp tác
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenStaticModal('Chính sách')} 
                  className="hover:text-white transition-colors text-left"
                >
                  Chính sách bảo mật
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenStaticModal('Điều khoản')} 
                  className="hover:text-white transition-colors text-left"
                >
                  Điều khoản sử dụng
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Box (4 cols) */}
          <div className="md:col-span-4 space-y-4 bg-[#3A4F3B]/50 p-6 rounded-lg border border-[#3A4F3B]">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#8DA399] flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Bản tin Xanh hàng tuần
            </h4>
            <p className="text-xs text-[#FDFCF8]/80 leading-relaxed">
              Nhận tổng hợp các bài viết mới nhất, cẩm nang mẹo xanh và câu trả lời hữu ích từ AI mỗi thứ Sáu.
            </p>

            {isSubscribed ? (
              <div className="p-3 bg-[#8DA399]/20 border border-[#8DA399] rounded text-xs text-[#8DA399] flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#8DA399]" />
                Cảm ơn bạn đã đăng ký nhận bản tin Trạm Xanh!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="Nhập email của bạn..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FDFCF8] text-[#1C1C1C] text-xs rounded border border-[#EAE3D2] focus:outline-none focus:ring-1 focus:ring-[#8DA399]"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-[#8DA399] text-[#2C3E2D] font-bold text-xs uppercase tracking-wider rounded hover:bg-white transition-colors"
                >
                  Đăng ký ngay
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#FDFCF8]/60 gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8DA399]"></span>
            <span>© 2026 Trạm Xanh Magazine. Tất cả nội dung xuất bản bằng Tiếng Việt.</span>
          </div>
          <div className="flex items-center gap-1">
            <span>Được thiết kế vì một tương lai bền vững với</span>
            <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
