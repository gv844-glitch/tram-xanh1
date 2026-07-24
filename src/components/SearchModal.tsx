import React, { useState, useEffect, useMemo } from 'react';
import { Article } from '../types';
import { ARTICLES } from '../data/articles';
import { CATEGORIES } from '../data/categories';
import { Search, X, Tag, ArrowRight, BookOpen, Sparkles, Folder } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
  initialQuery?: string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectArticle,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Extract all available tags for dynamic keyword suggestions
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    ARTICLES.forEach((art) => art.tags.forEach((t) => tagsSet.add(t)));
    return Array.from(tagsSet);
  }, []);

  // Suggested keywords matching current query typing
  const suggestedKeywords = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allTags.filter((tag) => tag.toLowerCase().includes(q) && tag.toLowerCase() !== q).slice(0, 5);
  }, [query, allTags]);

  if (!isOpen) return null;

  const filteredArticles = ARTICLES.filter((art) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      art.title.toLowerCase().includes(q) ||
      art.summary.toLowerCase().includes(q) ||
      art.tags.some((t) => t.toLowerCase().includes(q)) ||
      art.categoryName.toLowerCase().includes(q) ||
      art.author.name.toLowerCase().includes(q)
    );
  });

  const popularArticles = ARTICLES.slice(0, 4);

  const popularTags = [
    'Zero Waste',
    'Thảo Mộc',
    'Phân Compost',
    'Vườn Quốc Gia',
    'Năng Lượng Mặt Trời',
    'Tái Chế',
    'Sống Tối Giản',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-16 px-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FDFCF8] border border-[#EAE3D2] rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[82vh]">
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#EAE3D2] flex items-center gap-3 bg-[#F5F2EA]">
          <Search className="w-5 h-5 text-[#2C3E2D]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm bài viết theo tiêu đề, từ khóa, chuyên mục (vd: Compost, Thảo mộc, Rác...)"
            className="w-full bg-transparent text-sm font-medium text-[#1C1C1C] focus:outline-none placeholder-[#1C1C1C]/50"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-white/50"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2C3E2D] hover:bg-[#EAE3D2] rounded-lg transition-colors"
          >
            Đóng
          </button>
        </div>

        {/* Dynamic Suggested Keywords Bar while typing */}
        {suggestedKeywords.length > 0 && (
          <div className="px-5 py-2.5 bg-[#F5F2EA]/80 border-b border-[#EAE3D2] flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-[#2C3E2D] font-extrabold uppercase tracking-wider text-[10px] whitespace-nowrap flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#8DA399]" /> Từ khóa gợi ý:
            </span>
            <div className="flex gap-1.5">
              {suggestedKeywords.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#EAE3D2] hover:bg-[#2C3E2D] hover:text-white text-[#2C3E2D] font-medium text-[11px] whitespace-nowrap transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Category Shortcuts */}
        {!query && (
          <div className="px-5 py-3 bg-[#FDFCF8] border-b border-[#EAE3D2] space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-gray-500">
              <Folder className="w-3 h-3 text-[#8DA399]" />
              <span>Tìm theo chuyên mục:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setQuery(cat.name)}
                  className="px-2.5 py-1 rounded-lg bg-[#F5F2EA] hover:bg-[#2C3E2D] hover:text-white text-[#2C3E2D] text-xs font-semibold border border-[#EAE3D2] transition-colors"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Hot Tags Bar */}
        {!query && (
          <div className="px-5 py-2.5 bg-[#FDFCF8] border-b border-[#EAE3D2] flex items-center gap-2 overflow-x-auto text-xs">
            <span className="text-[#2C3E2D]/60 font-bold uppercase tracking-wider text-[10px] whitespace-nowrap flex items-center gap-1">
              <Tag className="w-3 h-3 text-[#8DA399]" /> Từ khóa phổ biến:
            </span>
            <div className="flex gap-1.5">
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-2.5 py-1 rounded-full bg-[#F1EDE4] hover:bg-[#2C3E2D] hover:text-white text-[#2C3E2D] font-medium text-[11px] whitespace-nowrap transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search Results List */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3 flex-1">
          {filteredArticles.length === 0 ? (
            <div className="py-8 text-center space-y-6">
              <div className="space-y-2">
                <BookOpen className="w-10 h-10 mx-auto text-[#8DA399] opacity-60" />
                <p className="text-sm font-bold text-[#2C3E2D]">
                  Không tìm thấy bài viết nào cho "{query}"
                </p>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Rất tiếc! Bạn có thể thử tìm từ khóa khác hoặc tham khảo các bài viết gợi ý dưới đây:
                </p>
              </div>

              {/* Popular Articles Suggestions */}
              <div className="pt-4 border-t border-[#EAE3D2] text-left space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#8DA399] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Gợi ý bài viết hay cho bạn
                </span>
                <div className="space-y-2">
                  {popularArticles.map((article) => (
                    <article
                      key={article.id}
                      onClick={() => {
                        onSelectArticle(article);
                        onClose();
                      }}
                      className="p-3 rounded-xl border border-[#EAE3D2] bg-white hover:bg-[#F5F2EA] transition-all cursor-pointer flex gap-3 items-center group"
                    >
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase font-bold text-[#8DA399]">
                          {article.categoryName}
                        </span>
                        <h4 className="text-xs font-serif font-bold text-[#2C3E2D] group-hover:text-[#3A4F3B] line-clamp-1">
                          {article.title}
                        </h4>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#8DA399] flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => {
                  onSelectArticle(article);
                  onClose();
                }}
                className="p-3.5 rounded-xl border border-[#EAE3D2] hover:border-[#8DA399] bg-white hover:bg-[#F5F2EA]/80 transition-all cursor-pointer flex gap-4 items-center group"
              >
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-extrabold text-[#8DA399] tracking-wider">
                      {article.categoryName}
                    </span>
                    <span className="text-[10px] text-gray-400">• {article.readTime}</span>
                  </div>
                  <h4 className="text-sm font-serif font-bold text-[#2C3E2D] group-hover:text-[#3A4F3B] line-clamp-1">
                    {article.title}
                  </h4>
                  <p className="text-xs text-gray-600 line-clamp-1 font-light">
                    {article.summary}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#8DA399] group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </article>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
