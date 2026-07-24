import React, { useState } from 'react';
import { NavTab, CategoryId } from '../types';
import { Search, Bookmark, Menu, X, Sparkles, Leaf } from 'lucide-react';

interface HeaderProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  onOpenSearch: () => void;
  savedCount: number;
  onOpenSaved: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenSearch,
  savedCount,
  onOpenSaved,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { id: NavTab; label: string; isAi?: boolean }[] = [
    { id: 'trang-chu', label: 'Trang chủ' },
    { id: 'song-khoe', label: 'Sống Khỏe' },
    { id: 'loi-song-xanh', label: 'Lối Sống Xanh' },
    { id: 'thien-nhien', label: 'Thiên Nhiên' },
    { id: 'khoa-hoc-moi-truong', label: 'Khoa Học' },
    { id: 'goc-huong-dan', label: 'Góc Hướng Dẫn' },
    { id: 'ai-tram-xanh', label: 'AI Trạm Xanh', isAi: true },
  ];

  const handleNavClick = (id: NavTab) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#EAE3D2] transition-colors duration-200">
      {/* Top Banner Accent */}
      <div className="bg-[#2C3E2D] text-[#F1EDE4] text-[11px] py-1.5 px-4 text-center tracking-wider flex items-center justify-center gap-2 font-sans font-medium">
        <Leaf className="w-3.5 h-3.5 text-[#8DA399]" />
        <span>Chào mừng bạn đến với <strong>Trạm Xanh</strong> — Tạp chí Lối sống Bền vững & Bảo vệ Môi trường</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-5 border-b border-[#EAE3D2]/60">
          {/* Logo & Slogan */}
          <button 
            onClick={() => handleNavClick('trang-chu')}
            className="flex flex-col text-left group focus:outline-none"
          >
            <div className="flex items-center gap-2">
              <span className="font-serif font-black text-2xl sm:text-3xl tracking-tight text-[#2C3E2D] group-hover:text-[#3A4F3B] transition-colors">
                TRẠM XANH
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-[#8DA399] animate-pulse"></span>
            </div>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#2C3E2D]/70 font-semibold mt-0.5">
              Điểm dừng để hiểu hơn, sống xanh hơn
            </span>
          </button>

          {/* Action Buttons (Search & Bookmarks) */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-2 rounded-md bg-[#F5F2EA] hover:bg-[#EAE3D2] text-[#2C3E2D] text-xs font-medium transition-colors border border-[#EAE3D2]"
              title="Tìm kiếm bài viết"
            >
              <Search className="w-4 h-4 text-[#2C3E2D]" />
              <span className="hidden md:inline">Tìm kiếm...</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-white rounded text-gray-500 border border-gray-200">
                ⌘K
              </kbd>
            </button>

            {/* Saved Articles */}
            <button
              onClick={onOpenSaved}
              className="relative p-2 rounded-md bg-[#F5F2EA] hover:bg-[#EAE3D2] text-[#2C3E2D] transition-colors border border-[#EAE3D2]"
              title="Bài viết đã lưu"
            >
              <Bookmark className="w-4 h-4" />
              {savedCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#2C3E2D] text-[#FDFCF8] text-[10px] font-bold rounded-full flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md bg-[#F5F2EA] text-[#2C3E2D] border border-[#EAE3D2]"
              aria-label="Toggle Navigation"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center justify-center gap-8 py-3.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 text-xs font-bold uppercase tracking-widest transition-all duration-200 flex items-center gap-1.5 ${
                  item.isAi
                    ? isActive
                      ? 'text-[#2C3E2D] bg-[#8DA399]/20 px-3 py-1 rounded-full border border-[#8DA399]'
                      : 'text-[#2C3E2D] bg-[#F1EDE4] hover:bg-[#8DA399]/20 px-3 py-1 rounded-full border border-[#EAE3D2]'
                    : isActive
                    ? 'text-[#2C3E2D] font-extrabold border-b-2 border-[#2C3E2D]'
                    : 'text-[#2C3E2D]/60 hover:text-[#2C3E2D]'
                }`}
              >
                {item.isAi && <Sparkles className="w-3.5 h-3.5 text-[#2C3E2D]" />}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#EAE3D2] space-y-2 animate-fadeIn">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#2C3E2D] text-[#FDFCF8]'
                      : 'text-[#2C3E2D] hover:bg-[#F5F2EA]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.isAi && <Sparkles className="w-4 h-4 text-[#8DA399]" />}
                    {item.label}
                  </span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#8DA399]"></span>}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
