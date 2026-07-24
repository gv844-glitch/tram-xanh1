import React from 'react';
import { Article } from '../types';
import { Bookmark, Clock, ArrowRight, CheckSquare } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  variant?: 'featured' | 'standard' | 'compact' | 'horizontal';
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  onSelect,
  isBookmarked,
  onToggleBookmark,
  variant = 'standard',
}) => {
  if (variant === 'featured') {
    return (
      <article className="group relative bg-[#FDFCF8] border border-[#EAE3D2] rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
        {/* Featured Image (Col 1) */}
        <div 
          onClick={() => onSelect(article)} 
          className="md:w-1/2 h-64 md:h-auto overflow-hidden relative cursor-pointer bg-[#2C3E2D]"
        >
          <img
            src={article.coverImage || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-[#2C3E2D] text-white text-[10px] font-extrabold uppercase tracking-widest rounded shadow">
              Tiêu điểm {article.categoryName}
            </span>
          </div>
        </div>

        {/* Featured Content (Col 2) */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1 font-medium">
                <Clock className="w-3.5 h-3.5 text-[#8DA399]" />
                {article.readTime}
              </span>
              <span>{article.publishDate}</span>
            </div>

            <h2 
              onClick={() => onSelect(article)}
              className="font-serif text-2xl md:text-3xl font-extrabold text-[#2C3E2D] group-hover:text-[#3A4F3B] leading-snug cursor-pointer transition-colors"
            >
              {article.title}
            </h2>

            <p className="text-sm text-gray-600 font-light leading-relaxed line-clamp-3">
              {article.summary}
            </p>
          </div>

          <div className="pt-4 border-t border-[#EAE3D2] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-8 h-8 rounded-full object-cover border border-[#8DA399]"
              />
              <span className="text-xs font-bold text-[#2C3E2D]">{article.author.name}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark(article.id);
                }}
                className={`p-2 rounded transition-colors ${
                  isBookmarked ? 'bg-[#2C3E2D] text-white' : 'bg-[#F5F2EA] text-[#2C3E2D] hover:bg-[#EAE3D2]'
                }`}
                title={isBookmarked ? 'Bỏ lưu' : 'Lưu bài'}
              >
                <Bookmark className="w-4 h-4 fill-current" />
              </button>

              <button
                onClick={() => onSelect(article)}
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#2C3E2D] group-hover:text-[#3A4F3B]"
              >
                <span>Đọc tiếp</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article 
        onClick={() => onSelect(article)}
        className="group bg-white border border-[#EAE3D2] rounded-xl p-4 hover:border-[#8DA399] hover:shadow-md transition-all cursor-pointer flex gap-4 items-start"
      >
        <img
          src={article.coverImage || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'}
          alt={article.title}
          className="w-24 h-24 object-cover rounded-lg flex-shrink-0 group-hover:opacity-90 transition-opacity"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80';
          }}
        />
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8DA399]">
              {article.categoryName}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(article.id);
              }}
              className="text-gray-400 hover:text-[#2C3E2D] p-1"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#2C3E2D] text-[#2C3E2D]' : ''}`} />
            </button>
          </div>
          <h4 className="text-sm font-serif font-bold text-[#2C3E2D] group-hover:text-[#3A4F3B] line-clamp-2 leading-tight">
            {article.title}
          </h4>
          <p className="text-xs text-gray-500 line-clamp-1 font-light">
            {article.summary}
          </p>
          <div className="text-[10px] text-gray-400 flex items-center gap-2 pt-1">
            <span>{article.author.name}</span>
            <span>• {article.readTime}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white border border-[#EAE3D2] rounded-xl overflow-hidden hover:border-[#8DA399] hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Cover Image */}
        <div 
          onClick={() => onSelect(article)}
          className="h-48 w-full overflow-hidden relative cursor-pointer bg-[#2C3E2D]"
        >
          <img
            src={article.coverImage || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="px-2.5 py-1 bg-[#FDFCF8]/90 backdrop-blur-sm text-[#2C3E2D] text-[10px] font-extrabold uppercase tracking-wider rounded border border-[#EAE3D2]">
              {article.categoryName}
            </span>
            {article.difficultyLevel && (
              <span className="px-2 py-0.5 bg-[#2C3E2D] text-white text-[10px] font-semibold rounded flex items-center gap-1">
                <CheckSquare className="w-3 h-3 text-[#8DA399]" />
                {article.difficultyLevel}
              </span>
            )}
          </div>
        </div>

        {/* Text Area */}
        <div className="p-5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#8DA399]" />
              {article.readTime}
            </span>
            <span>{article.publishDate}</span>
          </div>

          <h3 
            onClick={() => onSelect(article)}
            className="font-serif font-bold text-lg text-[#2C3E2D] group-hover:text-[#3A4F3B] leading-snug cursor-pointer line-clamp-2"
          >
            {article.title}
          </h3>

          <p className="text-xs text-gray-600 font-light leading-relaxed line-clamp-3">
            {article.summary}
          </p>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="p-5 pt-0 border-t border-transparent flex items-center justify-between">
        <span className="text-xs text-gray-500 font-medium">{article.author.name}</span>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(article.id);
            }}
            className={`p-1.5 rounded transition-colors ${
              isBookmarked ? 'text-[#2C3E2D] bg-[#F5F2EA]' : 'text-gray-400 hover:text-[#2C3E2D]'
            }`}
            title={isBookmarked ? 'Bỏ lưu' : 'Lưu bài'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => onSelect(article)}
            className="text-xs font-bold text-[#2C3E2D] hover:text-[#3A4F3B] uppercase tracking-wider flex items-center gap-1"
          >
            Đọc bài <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </article>
  );
};
