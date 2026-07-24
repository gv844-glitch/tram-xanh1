import React, { useState, useEffect } from 'react';
import { NavTab, Article, CategoryId, ReadingHistoryItem } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { CategoryView } from './components/CategoryView';
import { AiAssistantView } from './components/AiAssistantView';
import { SearchModal } from './components/SearchModal';
import { ArticleDetailModal } from './components/ArticleDetailModal';
import { SavedArticlesModal } from './components/SavedArticlesModal';
import { SavedArticlesView } from './components/SavedArticlesView';
import { StaticPagesModal } from './components/StaticPagesModal';
import { FloatingAiWidget } from './components/FloatingAiWidget';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('trang-chu');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [staticModalTitle, setStaticModalTitle] = useState<string | null>(null);
  const [aiArticleContext, setAiArticleContext] = useState<Article | string | null>(null);
  const [aiInitialQuery, setAiInitialQuery] = useState<string | null>(null);

  // Bookmarks persistence
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tramxanh_saved_articles');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Reading History persistence
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('tramxanh_reading_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('tramxanh_saved_articles', JSON.stringify(bookmarkedIds));
    } catch (e) {
      console.error('Error saving bookmarks to localStorage:', e);
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('tramxanh_reading_history', JSON.stringify(readingHistory));
    } catch (e) {
      console.error('Error saving reading history to localStorage:', e);
    }
  }, [readingHistory]);

  const toggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(articleId)
        ? prev.filter((id) => id !== articleId)
        : [...prev, articleId]
    );
  };

  const handleUpdateReadingProgress = (articleId: string, progress: number) => {
    setReadingHistory((prev) => {
      const existing = prev.find((item) => item.articleId === articleId);
      const newProgress = existing ? Math.max(existing.progressPercent, progress) : progress;
      const filtered = prev.filter((item) => item.articleId !== articleId);
      return [
        { articleId, timestamp: Date.now(), progressPercent: newProgress },
        ...filtered,
      ];
    });
  };

  const handleOpenSearchWithTopic = (topic: string) => {
    setSearchInitialQuery(topic);
    setIsSearchOpen(true);
  };

  const handleAskAiWithArticleContext = (articleOrTopic: Article | string, initialQuery?: string) => {
    setAiArticleContext(articleOrTopic);
    setAiInitialQuery(initialQuery || null);
    setActiveTab('ai-tram-xanh');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCF8] text-[#1C1C1C] font-sans antialiased">
      
      {/* Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSearch={() => {
          setSearchInitialQuery('');
          setIsSearchOpen(true);
        }}
        savedCount={bookmarkedIds.length}
        onOpenSaved={() => setIsSavedOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeTab === 'trang-chu' && (
          <HomeView
            onSelectArticle={setSelectedArticle}
            onNavigateTab={setActiveTab}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
            readingHistory={readingHistory}
            onOpenSearchWithTopic={handleOpenSearchWithTopic}
          />
        )}

        {activeTab === 'da-luu' && (
          <SavedArticlesView
            savedArticleIds={bookmarkedIds}
            onSelectArticle={setSelectedArticle}
            onRemoveBookmark={toggleBookmark}
            onNavigateTab={setActiveTab}
            readingHistory={readingHistory}
          />
        )}

        {activeTab === 'ai-tram-xanh' && (
          <AiAssistantView
            articleContext={aiArticleContext}
            initialQuery={aiInitialQuery}
            onClearInitialQuery={() => setAiInitialQuery(null)}
            onClearArticleContext={() => setAiArticleContext(null)}
            onSelectArticle={setSelectedArticle}
          />
        )}

        {activeTab !== 'trang-chu' && activeTab !== 'ai-tram-xanh' && activeTab !== 'da-luu' && (
          <CategoryView
            categoryId={activeTab as CategoryId}
            onSelectArticle={setSelectedArticle}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenStaticModal={setStaticModalTitle}
        onNavigateAi={() => {
          setActiveTab('ai-tram-xanh');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Modals & Drawers */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectArticle={setSelectedArticle}
        initialQuery={searchInitialQuery}
      />

      <ArticleDetailModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onSelectArticle={setSelectedArticle}
        isBookmarked={selectedArticle ? bookmarkedIds.includes(selectedArticle.id) : false}
        onToggleBookmark={toggleBookmark}
        onAskAiWithContext={handleAskAiWithArticleContext}
        onUpdateProgress={handleUpdateReadingProgress}
      />

      <SavedArticlesModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedArticleIds={bookmarkedIds}
        onSelectArticle={setSelectedArticle}
        onRemoveBookmark={toggleBookmark}
        readingHistory={readingHistory}
      />

      <StaticPagesModal
        title={staticModalTitle}
        onClose={() => setStaticModalTitle(null)}
      />

      {/* Floating AI Reading Assistant Widget */}
      <FloatingAiWidget
        articleContext={selectedArticle || aiArticleContext}
        onSelectArticle={(art) => setSelectedArticle(art)}
        onOpenFullAi={(topicOrArticle, initialQuery) => {
          if (topicOrArticle) setAiArticleContext(topicOrArticle);
          if (initialQuery) setAiInitialQuery(initialQuery);
          setActiveTab('ai-tram-xanh');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

    </div>
  );
}
