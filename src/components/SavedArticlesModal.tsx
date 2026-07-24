import React from 'react';
import { Article, ReadingHistoryItem } from '../types';
import { ARTICLES } from '../data/articles';
import { Bookmark, X, ArrowRight, Trash2, BookOpen, Leaf } from 'lucide-react';

interface SavedArticlesModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedArticleIds: string[];
  onSelectArticle: (article: Article) => void;
  onRemoveBookmark: (articleId: string) => void;
  readingHistory?: ReadingHistoryItem[];
}

export const SavedArticlesModal: React.FC<SavedArticlesModalProps> = ({
  isOpen,
  onClose,
  savedArticleIds,
  onSelectArticle,
  onRemoveBookmark,
  readingHistory = [],
}) => {
  if (!isOpen) return null;

  const savedArticles = ARTICLES.filter((art) => savedArticleIds.includes(art.id));

  const getProgress = (articleId: string) => {
    const item = readingHistory.find((h) => h.articleId === articleId);
    return item ? Math.round(item.progressPercent) : 0;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FDFCF8] border-l border-[#EAE3D2] shadow-2xl h-full w-full max-w-md p-6 flex flex-col justify-between overflow-hidden">
        
        {/* Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#EAE3D2]">
            <div className="flex items-center gap-2 text-[#2C3E2D]">
              <Bookmark className="w-5 h-5 fill-current" />
              <h3 className="font-serif font-bold text-lg">Bài viết đã lưu ({savedArticles.length})</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-700 rounded hover:bg-[#F5F2EA]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Saved Articles */}
          <div className="py-4 space-y-3 overflow-y-auto max-h-[calc(100vh-160px)]">
            {savedArticles.length === 0 ? (
              <div className="py-12 text-center text-[#2C3E2D] space-y-4 px-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#F5F2EA] border border-[#8DA399] flex items-center justify-center text-[#2C3E2D]">
                  <Leaf className="w-8 h-8 text-[#8DA399]" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-bold text-[#2C3E2D]">Bạn chưa lưu bài viết nào.</p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Hãy khám phá Trạm Xanh và lưu những bài viết bạn yêu thích.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#2C3E2D] text-white text-xs font-bold rounded-xl hover:bg-[#3A4F3B] transition-colors shadow-sm inline-flex items-center gap-1.5"
                >
                  <span>Khám phá bài viết</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              savedArticles.map((article) => {
                const progress = getProgress(article.id);
                return (
                  <div
                    key={article.id}
                    className="p-3 bg-white rounded-xl border border-[#EAE3D2] hover:border-[#8DA399] transition-all flex gap-3 items-center group shadow-sm"
                  >
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-16 h-16 object-cover rounded-lg flex-shrink-0 cursor-pointer"
                      onClick={() => {
                        onSelectArticle(article);
                        onClose();
                      }}
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <span className="text-[10px] uppercase font-bold text-[#8DA399]">
                        {article.categoryName}
                      </span>
                      <h4
                        onClick={() => {
                          onSelectArticle(article);
                          onClose();
                        }}
                        className="text-xs font-serif font-bold text-[#2C3E2D] group-hover:text-[#3A4F3B] line-clamp-2 cursor-pointer leading-snug"
                      >
                        {article.title}
                      </h4>

                      {progress > 0 && (
                        <div className="flex items-center gap-2 pt-0.5">
                          <div className="flex-1 bg-[#EAE3D2] h-1 rounded-full overflow-hidden">
                            <div className="bg-[#2C3E2D] h-full" style={{ width: `${progress}%` }} />
                          </div>
                          <span className="text-[9px] font-bold text-gray-500">{progress}%</span>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => onRemoveBookmark(article.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 rounded transition-colors"
                      title="Bỏ lưu"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Footer Note */}
        <div className="pt-4 border-t border-[#EAE3D2] text-[11px] text-gray-500 text-center">
          Danh sách bài viết được lưu trữ trực tiếp trên thiết bị của bạn.
        </div>

      </div>
    </div>
  );
};
