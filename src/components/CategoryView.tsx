import React, { useState, useMemo } from 'react';
import { Article, CategoryId } from '../types';
import { ARTICLES } from '../data/articles';
import { CATEGORIES } from '../data/categories';
import { ArticleCard } from './ArticleCard';
import { Filter, BookOpen, CheckSquare, Search, X } from 'lucide-react';

interface CategoryViewProps {
  categoryId: CategoryId;
  onSelectArticle: (article: Article) => void;
  bookmarkedIds: string[];
  onToggleBookmark: (articleId: string) => void;
}

export const CategoryView: React.FC<CategoryViewProps> = ({
  categoryId,
  onSelectArticle,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);

  const categoryInfo = CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
  const categoryArticles = ARTICLES.filter((a) => a.category === categoryId);

  // Extract all unique tags for this category
  const allTags = useMemo(() => {
    return Array.from(new Set(categoryArticles.flatMap((a) => a.tags)));
  }, [categoryArticles]);

  // Filtered articles based on search query, tags, difficulty
  const filteredArticles = useMemo(() => {
    return categoryArticles.filter((art) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = art.title.toLowerCase().includes(q);
        const matchesSummary = art.summary.toLowerCase().includes(q);
        const matchesTag = art.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesSummary && !matchesTag) return false;
      }
      if (selectedTag && !art.tags.includes(selectedTag)) return false;
      if (difficultyFilter && art.difficultyLevel !== difficultyFilter) return false;
      return true;
    });
  }, [categoryArticles, searchQuery, selectedTag, difficultyFilter]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Category Header Hero */}
      <div className="relative rounded-2xl overflow-hidden bg-[#2C3E2D] border border-[#3A4F3B] p-8 sm:p-12 text-[#FDFCF8] shadow-lg">
        <div className="absolute inset-0 opacity-30">
          <img
            src={categoryInfo.image}
            alt={categoryInfo.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E2D] via-[#2C3E2D]/90 to-transparent"></div>

        <div className="relative z-10 space-y-3 max-w-2xl">
          <span className="inline-block px-3 py-1 bg-[#8DA399] text-[#2C3E2D] text-[10px] font-extrabold uppercase tracking-widest rounded-md">
            Chuyên mục đọc
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black tracking-tight">
            {categoryInfo.name}
          </h1>
          <p className="text-sm sm:text-base text-[#FDFCF8]/90 font-light leading-relaxed">
            {categoryInfo.description}
          </p>
          <div className="pt-2 text-xs text-[#8DA399] font-bold flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span>Tổng cộng {categoryArticles.length} bài viết</span>
          </div>
        </div>
      </div>

      {/* Category In-depth Search & Filter Toolbar */}
      <div className="p-4 sm:p-5 bg-[#F5F2EA] border border-[#EAE3D2] rounded-2xl space-y-4">
        
        {/* Search Box Inside Category */}
        <div className="relative w-full max-w-xl">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(12);
            }}
            placeholder={`Tìm bài viết trong chuyên mục ${categoryInfo.name}...`}
            className="w-full pl-10 pr-10 py-2.5 bg-white border border-[#EAE3D2] rounded-xl text-xs sm:text-sm text-[#1C1C1C] placeholder-gray-400 focus:outline-none focus:border-[#2C3E2D]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Tag & Difficulty Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EAE3D2]">
          
          {/* Tag Pills */}
          <div className="flex items-center gap-2 overflow-x-auto text-xs py-1 max-w-full scrollbar-none">
            <span className="font-bold text-[#2C3E2D] flex items-center gap-1 text-[11px] uppercase tracking-wider whitespace-nowrap">
              <Filter className="w-3.5 h-3.5 text-[#8DA399]" /> Thẻ bài:
            </span>
            <button
              onClick={() => { setSelectedTag(null); setVisibleCount(12); }}
              className={`px-3 py-1 rounded-full font-semibold transition-colors whitespace-nowrap ${
                selectedTag === null
                  ? 'bg-[#2C3E2D] text-white'
                  : 'bg-[#FDFCF8] text-[#2C3E2D] border border-[#EAE3D2] hover:bg-[#EAE3D2]'
              }`}
            >
              Tất cả
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setSelectedTag(selectedTag === tag ? null : tag);
                  setVisibleCount(12);
                }}
                className={`px-3 py-1 rounded-full font-semibold transition-colors whitespace-nowrap ${
                  selectedTag === tag
                    ? 'bg-[#2C3E2D] text-white'
                    : 'bg-[#FDFCF8] text-[#2C3E2D] border border-[#EAE3D2] hover:bg-[#EAE3D2]'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Difficulty Filter */}
          {categoryId === 'goc-huong-dan' && (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-[#2C3E2D] text-[11px] uppercase tracking-wider flex items-center gap-1">
                <CheckSquare className="w-3.5 h-3.5 text-[#8DA399]" /> Mức độ:
              </span>
              {['Dễ làm', 'Trung bình', 'Nâng cao'].map((level) => (
                <button
                  key={level}
                  onClick={() => {
                    setDifficultyFilter(difficultyFilter === level ? null : level);
                    setVisibleCount(12);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all ${
                    difficultyFilter === level
                      ? 'bg-[#2C3E2D] text-white border-[#2C3E2D]'
                      : 'bg-white text-[#2C3E2D] border-[#EAE3D2] hover:bg-[#EAE3D2]'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="py-16 text-center text-[#2C3E2D]/60 space-y-3 bg-white rounded-2xl border border-[#EAE3D2] p-8">
          <BookOpen className="w-12 h-12 mx-auto text-[#8DA399] opacity-60" />
          <h3 className="text-lg font-serif font-bold text-[#2C3E2D]">
            Không tìm thấy bài viết phù hợp
          </h3>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Thử thay đổi từ khóa tìm kiếm hoặc chọn thẻ chuyên mục khác để khám phá bài viết.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTag(null);
              setDifficultyFilter(null);
            }}
            className="px-5 py-2.5 bg-[#2C3E2D] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#3A4F3B] transition-colors"
          >
            Xóa bộ lọc tìm kiếm
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                onSelect={onSelectArticle}
                isBookmarked={bookmarkedIds.includes(article.id)}
                onToggleBookmark={onToggleBookmark}
                variant="standard"
              />
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="text-center pt-4">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-8 py-3 bg-[#2C3E2D] text-white text-xs font-extrabold uppercase tracking-widest rounded-xl hover:bg-[#3A4F3B] transition-all shadow-md"
              >
                Xem thêm bài viết ({filteredArticles.length - visibleCount} bài còn lại)
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
};
