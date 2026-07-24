import React from 'react';
import { Article, NavTab, ReadingHistoryItem } from '../types';
import { ARTICLES } from '../data/articles';
import { 
  Bookmark, 
  Trash2, 
  Clock, 
  ArrowRight, 
  BookOpen, 
  Compass, 
  Sparkles,
  BookMarked
} from 'lucide-react';

interface SavedArticlesViewProps {
  savedArticleIds: string[];
  onSelectArticle: (article: Article) => void;
  onRemoveBookmark: (articleId: string) => void;
  onNavigateTab: (tab: NavTab) => void;
  readingHistory: ReadingHistoryItem[];
}

export const SavedArticlesView: React.FC<SavedArticlesViewProps> = ({
  savedArticleIds,
  onSelectArticle,
  onRemoveBookmark,
  onNavigateTab,
  readingHistory,
}) => {
  const savedArticles = ARTICLES.filter((art) => savedArticleIds.includes(art.id));

  const getProgress = (articleId: string) => {
    const item = readingHistory.find((h) => h.articleId === articleId);
    return item ? Math.round(item.progressPercent) : 0;
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="bg-[#2C3E2D] text-[#FDFCF8] p-8 rounded-2xl border border-[#3A4F3B] shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#8DA399]/30 rounded-full text-[#8DA399] text-xs font-bold uppercase tracking-wider border border-[#8DA399]/40">
            <Bookmark className="w-3.5 h-3.5 fill-current" /> Tủ sách cá nhân
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold">
            Bài viết đã lưu ({savedArticles.length})
          </h1>
          <p className="text-sm text-[#FDFCF8]/80 font-light">
            Nơi lưu trữ những cẩm nang, kiến thức sống xanh và nghiên cứu bạn quan tâm để xem lại bất cứ lúc nào.
          </p>
        </div>

        {savedArticles.length > 0 && (
          <button
            onClick={() => onNavigateTab('trang-chu')}
            className="px-4 py-2.5 bg-[#8DA399] text-[#2C3E2D] font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-white transition-all shadow flex items-center gap-2 whitespace-nowrap"
          >
            <Compass className="w-4 h-4" />
            <span>Khám phá thêm</span>
          </button>
        )}
      </div>

      {/* Main Content Body */}
      {savedArticles.length === 0 ? (
        /* Empty State with friendly message & illustration */
        <div className="bg-white border border-[#EAE3D2] rounded-2xl p-10 sm:p-16 text-center space-y-6 shadow-sm max-w-2xl mx-auto my-12">
          <div className="w-20 h-20 mx-auto rounded-full bg-[#F5F2EA] border-2 border-[#8DA399] flex items-center justify-center text-[#2C3E2D] shadow-inner">
            <BookMarked className="w-10 h-10 text-[#8DA399]" />
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-2xl font-bold text-[#2C3E2D]">
              Bạn chưa lưu bài viết nào
            </h3>
            <p className="text-sm text-gray-600 font-light leading-relaxed max-w-md mx-auto whitespace-pre-line">
              Hãy khám phá Trạm Xanh và lưu những bài viết bạn yêu thích.
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={() => onNavigateTab('trang-chu')}
              className="px-8 py-3.5 bg-[#2C3E2D] text-white font-extrabold text-xs uppercase tracking-widest rounded-xl hover:bg-[#3A4F3B] transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Khám phá bài viết ngay</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Saved Articles Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedArticles.map((article) => {
            const progress = getProgress(article.id);
            return (
              <div
                key={article.id}
                className="bg-white border border-[#EAE3D2] hover:border-[#8DA399] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Article Cover & Tag */}
                  <div className="relative h-48 overflow-hidden bg-[#2C3E2D] cursor-pointer" onClick={() => onSelectArticle(article)}>
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#2C3E2D]/90 text-[#FDFCF8] text-[10px] font-bold uppercase tracking-wider rounded backdrop-blur-sm">
                      {article.categoryName}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveBookmark(article.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-red-600 hover:text-white text-gray-700 rounded-full shadow transition-all"
                      title="Bỏ lưu bài viết"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#8DA399]" />
                        {article.readTime}
                      </span>
                      <span className="text-[11px]">{article.publishDate}</span>
                    </div>

                    <h3 
                      onClick={() => onSelectArticle(article)}
                      className="font-serif font-bold text-lg text-[#2C3E2D] group-hover:text-[#3A4F3B] line-clamp-2 leading-snug cursor-pointer"
                    >
                      {article.title}
                    </h3>

                    <p className="text-xs text-gray-600 line-clamp-2 font-light leading-relaxed">
                      {article.summary}
                    </p>

                    {/* Progress Bar if started */}
                    {progress > 0 && (
                      <div className="pt-2 space-y-1">
                        <div className="flex justify-between text-[11px] font-bold text-[#2C3E2D]">
                          <span>Tiến độ đọc</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="w-full bg-[#EAE3D2] h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-[#2C3E2D] h-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-5 pt-0 border-t border-gray-100 mt-2 flex items-center justify-between">
                  <button
                    onClick={() => onSelectArticle(article)}
                    className="w-full py-2.5 bg-[#F5F2EA] hover:bg-[#2C3E2D] hover:text-white text-[#2C3E2D] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <span>{progress > 0 && progress < 100 ? 'Tiếp tục đọc' : 'Đọc bài viết'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
