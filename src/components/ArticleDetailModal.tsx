import React, { useState, useRef, useEffect } from 'react';
import { Article } from '../types';
import { ARTICLES } from '../data/articles';
import { 
  X, 
  Bookmark, 
  Share2, 
  Check, 
  Clock, 
  Calendar, 
  Tag, 
  BookOpen, 
  Sparkles,
  ArrowLeft,
  CheckSquare,
  ListOrdered,
  Quote,
  Lightbulb,
  Facebook,
  Send,
  Mail,
  Copy,
  ThumbsUp,
  ArrowRight
} from 'lucide-react';

interface ArticleDetailModalProps {
  article: Article | null;
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  onAskAiWithContext: (articleOrTopic: Article | string, initialQuery?: string) => void;
  onUpdateProgress?: (articleId: string, progress: number) => void;
}

export const ArticleDetailModal: React.FC<ArticleDetailModalProps> = ({
  article,
  onClose,
  onSelectArticle,
  isBookmarked,
  onToggleBookmark,
  onAskAiWithContext,
  onUpdateProgress,
}) => {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(128);

  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset scroll when article changes
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
      setScrollProgress(0);
    }
    setLiked(false);
    setLikeCount(Math.floor(Math.random() * 80) + 85);
    
    // Register initial article view with minimal progress
    if (article && onUpdateProgress) {
      onUpdateProgress(article.id, 10);
    }
  }, [article?.id]);

  if (!article) return null;

  // Handle scroll to calculate reading progress
  const handleScroll = () => {
    if (contentRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
      const totalScroll = scrollHeight - clientHeight;
      if (totalScroll > 0) {
        const currentProgress = (scrollTop / totalScroll) * 100;
        const progressVal = Math.min(100, Math.max(0, currentProgress));
        setScrollProgress(progressVal);
        if (onUpdateProgress && article) {
          onUpdateProgress(article.id, Math.round(progressVal));
        }
      }
    }
  };

  // 4 to 6 related articles from the same category
  const sameCategoryArticles = ARTICLES.filter(
    (art) => art.id !== article.id && art.category === article.category
  );
  const relatedArticles = sameCategoryArticles.length >= 4 
    ? sameCategoryArticles.slice(0, 6) 
    : [
        ...sameCategoryArticles,
        ...ARTICLES.filter(
          (art) => art.id !== article.id && art.category !== article.category
        )
      ].slice(0, 6);

  // Next reading articles ("Bạn có thể thích")
  const nextReadingArticles = ARTICLES.filter(
    (art) => art.id !== article.id && art.category === article.category
  ).slice(0, 3);

  // Scroll to section ID
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareToast('Đã sao chép liên kết bài viết!');
    setTimeout(() => setShareToast(null), 3000);
  };

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
    setShareToast('Mở Facebook để chia sẻ!');
    setTimeout(() => setShareToast(null), 3000);
  };

  const handleShareZalo = () => {
    navigator.clipboard.writeText(`${article.title} - ${window.location.href}`);
    setShareToast('Đã sao chép nội dung chia sẻ Zalo!');
    setTimeout(() => setShareToast(null), 3000);
  };

  const handleShareEmail = () => {
    const subject = encodeURIComponent(`Bài viết hay trên Trạm Xanh: ${article.title}`);
    const body = encodeURIComponent(`Mời bạn đọc bài viết "${article.title}" tại Trạm Xanh:\n\n${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'large':
        return 'text-lg leading-loose space-y-7';
      case 'xlarge':
        return 'text-xl leading-loose space-y-8';
      default:
        return 'text-base leading-relaxed space-y-6';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      <div className="bg-[#FDFCF8] border border-[#EAE3D2] rounded-2xl shadow-2xl w-full max-w-5xl h-[92vh] flex flex-col relative overflow-hidden">
        
        {/* Reading Progress Bar (Fixed Top) */}
        <div className="w-full bg-[#EAE3D2] h-1.5 relative z-30">
          <div 
            className="bg-[#2C3E2D] h-full transition-all duration-150 ease-out" 
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Top Floating Control Bar */}
        <div className="bg-[#FDFCF8]/95 backdrop-blur-md px-4 sm:px-6 py-3 border-b border-[#EAE3D2] flex items-center justify-between z-20 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2C3E2D] hover:text-[#3A4F3B] py-1.5 px-3 rounded-lg hover:bg-[#F5F2EA] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại chuyên mục {article.categoryName}</span>
          </button>

          {/* Reading Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Font Size Adjuster */}
            <div className="hidden sm:flex items-center bg-[#F5F2EA] border border-[#EAE3D2] rounded-lg p-0.5">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-2 py-1 text-xs font-bold rounded ${
                  fontSize === 'normal' ? 'bg-[#2C3E2D] text-white shadow-sm' : 'text-[#2C3E2D] hover:bg-[#EAE3D2]'
                }`}
                title="Cỡ chữ tiêu chuẩn"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-2 py-1 text-sm font-bold rounded ${
                  fontSize === 'large' ? 'bg-[#2C3E2D] text-white shadow-sm' : 'text-[#2C3E2D] hover:bg-[#EAE3D2]'
                }`}
                title="Cỡ chữ lớn"
              >
                A+
              </button>
              <button
                onClick={() => setFontSize('xlarge')}
                className={`px-2 py-1 text-base font-bold rounded ${
                  fontSize === 'xlarge' ? 'bg-[#2C3E2D] text-white shadow-sm' : 'text-[#2C3E2D] hover:bg-[#EAE3D2]'
                }`}
                title="Cỡ chữ rất lớn"
              >
                A++
              </button>
            </div>

            {/* Bookmark Toggle */}
            <button
              onClick={() => onToggleBookmark(article.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                isBookmarked
                  ? 'bg-[#2C3E2D] text-white border-[#2C3E2D]'
                  : 'bg-[#F5F2EA] text-[#2C3E2D] border-[#EAE3D2] hover:bg-[#EAE3D2]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              <span className="hidden md:inline">{isBookmarked ? 'Đã lưu' : 'Lưu bài viết'}</span>
            </button>

            {/* Share Menu Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F2EA] text-[#2C3E2D] border border-[#EAE3D2] hover:bg-[#EAE3D2] transition-colors text-xs font-bold"
                title="Chia sẻ bài viết"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden md:inline">Chia sẻ</span>
              </button>

              {/* Share Popover Menu */}
              {showShareMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-[#EAE3D2] rounded-xl shadow-xl py-2 z-50 animate-fadeIn">
                  <button
                    onClick={() => { handleCopyLink(); setShowShareMenu(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-[#F5F2EA] flex items-center gap-2.5"
                  >
                    <Copy className="w-4 h-4 text-[#8DA399]" />
                    Sao chép liên kết
                  </button>
                  <button
                    onClick={() => { handleShareFacebook(); setShowShareMenu(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-[#F5F2EA] flex items-center gap-2.5"
                  >
                    <Facebook className="w-4 h-4 text-blue-600" />
                    Chia sẻ Facebook
                  </button>
                  <button
                    onClick={() => { handleShareZalo(); setShowShareMenu(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-[#F5F2EA] flex items-center gap-2.5"
                  >
                    <Send className="w-4 h-4 text-blue-500" />
                    Chia sẻ Zalo
                  </button>
                  <button
                    onClick={() => { handleShareEmail(); setShowShareMenu(false); }}
                    className="w-full text-left px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-[#F5F2EA] flex items-center gap-2.5"
                  >
                    <Mail className="w-4 h-4 text-amber-600" />
                    Gửi Email
                  </button>
                </div>
              )}
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-[#F5F2EA] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Share Toast Notification */}
        {shareToast && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 bg-[#2C3E2D] text-white text-xs font-bold py-2 px-4 rounded-full shadow-lg flex items-center gap-2 animate-bounce">
            <Check className="w-4 h-4 text-[#8DA399]" />
            <span>{shareToast}</span>
          </div>
        )}

        {/* Scrollable Article Body */}
        <div 
          ref={contentRef} 
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto"
        >
          {/* Hero Header Cover */}
          <div className="relative h-80 sm:h-96 md:h-[420px] w-full overflow-hidden bg-[#2C3E2D]">
            <img
              src={article.coverImage || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'}
              alt={article.title}
              className="w-full h-full object-cover opacity-90 scale-100 hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C291D] via-[#1C291D]/40 to-transparent"></div>
            
            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 text-white space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1 bg-[#8DA399] text-[#2C3E2D] text-xs font-black uppercase tracking-widest rounded-md">
                  {article.categoryName}
                </span>
                {article.difficultyLevel && (
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-md border border-white/30 flex items-center gap-1">
                    <CheckSquare className="w-3.5 h-3.5 text-[#8DA399]" />
                    Độ khó: {article.difficultyLevel}
                  </span>
                )}
                {article.isFeatured && (
                  <span className="px-3 py-1 bg-amber-500 text-gray-950 text-xs font-bold rounded-md uppercase tracking-wider">
                    Bài viết nổi bật
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-black leading-tight max-w-4xl tracking-tight text-shadow">
                {article.title}
              </h1>

              <p className="text-sm sm:text-base text-gray-200 font-light max-w-3xl line-clamp-2 leading-relaxed">
                {article.summary}
              </p>
            </div>
          </div>

          {/* Article Main Container */}
          <div className="max-w-4xl mx-auto px-6 sm:px-10 py-8 space-y-10">
            
            {/* Author Profile Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-4 px-6 border-y border-[#EAE3D2] bg-[#F5F2EA]/60 rounded-xl">
              <div className="flex items-center gap-3.5">
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#8DA399] shadow-sm"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#2C3E2D]">{article.author.name}</h4>
                  <p className="text-xs text-gray-600">{article.author.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs text-gray-600 font-medium">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#8DA399]" />
                  {article.publishDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#8DA399]" />
                  {article.readTime}
                </span>
              </div>
            </div>

            {/* Table of Contents (Mục Lục Bài Viết) */}
            {article.sections && article.sections.length > 0 && (
              <div className="bg-[#F1EDE4] border border-[#EAE3D2] rounded-xl p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#2C3E2D]">
                  <ListOrdered className="w-4 h-4 text-[#8DA399]" />
                  <span>Mục lục bài viết</span>
                </div>
                <nav className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {article.sections.map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => scrollToSection(sec.id)}
                      className="text-left font-medium text-[#2C3E2D] hover:text-[#3A4F3B] hover:underline py-1 px-2.5 rounded hover:bg-[#EAE3D2]/60 transition-colors line-clamp-1 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8DA399]"></span>
                      <span>{sec.title}</span>
                    </button>
                  ))}
                </nav>
              </div>
            )}

            {/* Key Takeaways Highlight Box */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 && (
              <div className="p-6 bg-[#2C3E2D] text-[#FDFCF8] rounded-xl space-y-3 shadow-md">
                <h4 className="text-xs font-black uppercase tracking-widest text-[#8DA399] flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Điểm cốt lõi bài viết
                </h4>
                <ul className="space-y-2.5 text-sm font-medium">
                  {article.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#8DA399] flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Materials Needed Checklist (for DIY / Guides) */}
            {article.materialsNeeded && article.materialsNeeded.length > 0 && (
              <div className="p-6 bg-white border border-[#EAE3D2] rounded-xl space-y-3 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#2C3E2D] flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-[#8DA399]" />
                  Nguyên liệu & Dụng cụ cần chuẩn bị
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-gray-700 font-medium">
                  {article.materialsNeeded.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 bg-[#F5F2EA] rounded-lg">
                      <span className="w-2 h-2 rounded-full bg-[#2C3E2D]"></span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pull Quote Display */}
            {article.quote && (
              <blockquote className="my-8 p-6 bg-[#F5F2EA] border-l-4 border-[#2C3E2D] rounded-r-xl space-y-2">
                <div className="flex items-center gap-2 text-[#8DA399]">
                  <Quote className="w-6 h-6" />
                </div>
                <p className="font-serif italic text-lg sm:text-xl text-[#2C3E2D] leading-relaxed">
                  "{article.quote.text}"
                </p>
                {article.quote.author && (
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-600 text-right pt-1">
                    — {article.quote.author}
                  </p>
                )}
              </blockquote>
            )}

            {/* Main Content Render */}
            <div className={`text-[#1C1C1C] font-sans ${getFontSizeClass()}`}>
              {article.sections && article.sections.length > 0 ? (
                article.sections.map((sec, sIdx) => (
                  <section key={sec.id} id={sec.id} className="space-y-4 pt-4">
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2C3E2D] border-b border-[#EAE3D2] pb-2 mt-6">
                      {sec.title}
                    </h2>
                    {sec.content.map((p, pIdx) => (
                      <p 
                        key={pIdx} 
                        className={sIdx === 0 && pIdx === 0 ? 'editorial-dropcap font-normal' : 'font-normal'}
                      >
                        {p}
                      </p>
                    ))}
                  </section>
                ))
              ) : (
                article.content.map((paragraph, idx) => (
                  <p 
                    key={idx} 
                    className={idx === 0 ? 'editorial-dropcap font-normal' : 'font-normal'}
                  >
                    {paragraph}
                  </p>
                ))
              )}
            </div>

            {/* Practical Advice / Tips Callout */}
            {article.practicalTips && article.practicalTips.length > 0 && (
              <div className="p-6 bg-amber-50/80 border border-amber-200 rounded-xl space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-widest text-amber-900 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  Mẹo thực hành chi tiết
                </h4>
                <ul className="space-y-2 text-xs text-amber-950 font-medium">
                  {article.practicalTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags & Reader Reaction Bar */}
            <div className="pt-6 border-t border-[#EAE3D2] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#2C3E2D] flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Thẻ:
                </span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#F5F2EA] text-[#2C3E2D] text-xs font-semibold rounded-full border border-[#EAE3D2]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Reader Reaction Button */}
              <button
                onClick={() => {
                  setLiked(!liked);
                  setLikeCount(liked ? likeCount - 1 : likeCount + 1);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  liked
                    ? 'bg-[#2C3E2D] text-white shadow-sm'
                    : 'bg-[#F5F2EA] text-[#2C3E2D] hover:bg-[#EAE3D2]'
                }`}
              >
                <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                <span>Hữu ích ({likeCount})</span>
              </button>
            </div>

            {/* End of Article AI Callout Banner */}
            <div className="bg-[#2C3E2D] text-[#FDFCF8] p-6 sm:p-8 rounded-2xl flex flex-col space-y-4 shadow-lg border border-[#3A4F3B]">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <h4 className="font-serif text-lg sm:text-xl font-bold flex items-center justify-center md:justify-start gap-2 text-[#FDFCF8]">
                    <Sparkles className="w-5 h-5 text-[#8DA399]" />
                    Bạn còn điều gì muốn tìm hiểu?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#FDFCF8]/90 max-w-xl font-light leading-relaxed">
                    Trợ lý AI Trạm Xanh luôn sẵn sàng giải thích sâu hơn, tóm tắt cẩm nang hoặc gợi ý công việc thực tế tiếp theo từ bài viết này.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onAskAiWithContext(article);
                  }}
                  className="px-6 py-3.5 bg-[#8DA399] text-[#2C3E2D] font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-white transition-all shadow-md whitespace-nowrap flex-shrink-0 flex items-center gap-2"
                >
                  <span>🌿 Hỏi AI Trạm Xanh</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Action Chips inside Article Modal */}
              <div className="pt-3 border-t border-[#3A4F3B] space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8DA399] block">
                  Tác vụ AI hỗ trợ đọc bài nhanh:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: '🌱 Tóm tắt bài viết', query: 'Tóm tắt bài viết' },
                    { label: '📖 Giải thích dễ hiểu hơn', query: 'Giải thích dễ hiểu hơn' },
                    { label: '💡 Điều quan trọng nhất', query: 'Những điều quan trọng nhất trong bài viết này' },
                    { label: '✅ Tôi nên bắt đầu từ đâu?', query: 'Tôi nên bắt đầu từ đâu sau khi đọc bài này?' },
                    { label: '♻ Gợi ý việc làm hôm nay', query: 'Gợi ý việc làm hôm nay từ bài viết này' },
                    { label: '📚 Bài viết liên quan', query: 'Gợi ý các bài viết liên quan đến chủ đề này' }
                  ].map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onClose();
                        onAskAiWithContext(article, action.query);
                      }}
                      className="px-3.5 py-2 bg-[#3A4F3B] hover:bg-[#8DA399] hover:text-[#2C3E2D] text-[#FDFCF8] text-xs font-semibold rounded-lg transition-all border border-[#8DA399]/40 shadow-sm flex items-center gap-1.5"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Back to Category & Next Reading Recommendation */}
            {nextReadingArticles.length > 0 && (
              <div className="pt-8 border-t border-[#EAE3D2] space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#8DA399]">
                      Đọc tiếp theo
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#2C3E2D]">
                      Bài viết tiếp theo
                    </h3>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-xs font-bold text-[#2C3E2D] hover:text-[#3A4F3B] uppercase tracking-wider flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Quay lại {article.categoryName}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {nextReadingArticles.map((nextArt) => (
                    <div
                      key={nextArt.id}
                      onClick={() => onSelectArticle(nextArt)}
                      className="group cursor-pointer bg-white border border-[#EAE3D2] rounded-xl overflow-hidden hover:border-[#8DA399] hover:shadow-lg transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="h-36 overflow-hidden relative">
                          <img
                            src={nextArt.coverImage}
                            alt={nextArt.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#2C3E2D] text-white text-[10px] font-bold rounded">
                            {nextArt.categoryName}
                          </span>
                        </div>
                        <div className="p-4 space-y-2">
                          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                            {nextArt.readTime}
                          </span>
                          <h4 className="font-serif font-bold text-sm text-[#2C3E2D] group-hover:text-[#3A4F3B] line-clamp-2 leading-snug">
                            {nextArt.title}
                          </h4>
                          <p className="text-xs text-gray-600 line-clamp-2 font-light">
                            {nextArt.summary}
                          </p>
                        </div>
                      </div>
                      <div className="p-4 pt-0 flex items-center justify-between text-xs font-bold text-[#2C3E2D]">
                        <span>Đọc ngay</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Articles Section (4-6 articles) */}
            {relatedArticles.length > 0 && (
              <div className="pt-8 border-t border-[#EAE3D2] space-y-6">
                <h3 className="font-serif text-xl font-bold text-[#2C3E2D]">
                  Bài viết liên quan
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {relatedArticles.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => onSelectArticle(rel)}
                      className="group cursor-pointer bg-[#F5F2EA]/70 border border-[#EAE3D2] rounded-xl p-3 hover:bg-white hover:border-[#8DA399] hover:shadow-md transition-all flex gap-3 items-center"
                    >
                      <img
                        src={rel.coverImage}
                        alt={rel.title}
                        className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="space-y-1 min-w-0">
                        <span className="text-[10px] uppercase font-bold text-[#8DA399]">
                          {rel.readTime}
                        </span>
                        <h4 className="text-xs font-serif font-bold text-[#2C3E2D] group-hover:text-[#3A4F3B] line-clamp-2 leading-tight">
                          {rel.title}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Back Button */}
            <div className="pt-8 text-center border-t border-[#EAE3D2]">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-[#2C3E2D] text-white text-xs font-extrabold uppercase tracking-widest rounded-xl hover:bg-[#3A4F3B] transition-colors inline-flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Quay lại chuyên mục {article.categoryName}</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
