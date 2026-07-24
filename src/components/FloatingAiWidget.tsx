import React, { useState, useRef, useEffect } from 'react';
import { Article, ChatMessage } from '../types';
import { generateUniversalAnswer } from '../utils/aiResponder';
import { 
  Sparkles, 
  Send, 
  Bot, 
  X, 
  Minimize2, 
  Maximize2, 
  RefreshCw, 
  Copy, 
  Check, 
  BookOpen, 
  ArrowRight,
  Clock
} from 'lucide-react';

interface FloatingAiWidgetProps {
  articleContext?: Article | string | null;
  onSelectArticle?: (article: Article) => void;
  onOpenFullAi?: (topicOrArticle?: Article | string, initialQuery?: string) => void;
}

export const FloatingAiWidget: React.FC<FloatingAiWidgetProps> = ({
  articleContext,
  onSelectArticle,
  onOpenFullAi
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const activeArticleObj = typeof articleContext === 'object' && articleContext !== null ? articleContext : null;
  const activeTopicTitle = typeof articleContext === 'string' ? articleContext : activeArticleObj?.title || null;

  const defaultWelcomeText = activeTopicTitle
    ? `Xin chào!\nMình là AI Trạm Xanh 🌿\n\nMình đang đọc cùng bạn bài viết:\n"${activeTopicTitle}"\n\nHãy chọn một tác vụ bên dưới hoặc hỏi mình bất kỳ câu nào nhé!`
    : `Xin chào!\nMình là AI Trạm Xanh 🌿\n\nMình có thể giúp bạn:\n• Giải thích bài viết\n• Trả lời câu hỏi về môi trường\n• Tư vấn sống xanh\n• Gợi ý những bài viết phù hợp\n\nBạn muốn tìm hiểu điều gì hôm nay?`;

  const defaultSuggestions = activeTopicTitle
    ? [
        '🌱 Tóm tắt bài viết',
        '📖 Giải thích dễ hiểu hơn',
        '💡 Điều quan trọng nhất',
        '✅ Tôi nên bắt đầu từ đâu?',
        '♻ Gợi ý việc làm hôm nay'
      ]
    : [
        '🌱 Làm sao bắt đầu sống xanh?',
        '♻ Cách giảm rác nhựa?',
        '🌳 Vì sao cần bảo vệ rừng?',
        '🥗 Ăn uống xanh là gì?'
      ];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'floating-welcome',
      role: 'assistant',
      text: defaultWelcomeText,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      suggestions: defaultSuggestions
    }
  ]);

  const [inputPrompt, setInputPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isLoading, isOpen, isMinimized]);

  // Handle Send Message
  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputPrompt;
    if (!textToSend.trim() || isLoading) return;

    const userMsgText = textToSend.trim();

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: userMsgText,
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputPrompt('');
    setIsLoading(true);

    const historyPayload = messages.slice(-6).map((m) => ({
      role: m.role,
      text: m.text
    }));

    const articleContextData = activeArticleObj
      ? {
          id: activeArticleObj.id,
          title: activeArticleObj.title,
          summary: activeArticleObj.summary,
          categoryName: activeArticleObj.categoryName,
          keyTakeaways: activeArticleObj.keyTakeaways,
          practicalTips: activeArticleObj.practicalTips,
          content: activeArticleObj.content
        }
      : activeTopicTitle
      ? { title: activeTopicTitle, summary: '' }
      : null;

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsgText,
          history: historyPayload,
          articleContext: articleContextData
        })
      });

      if (!response.ok) throw new Error('API Endpoint unreachable');

      const data = await response.json();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: data.answer || generateUniversalAnswer(userMsgText, historyPayload, articleContextData).answer,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        suggestions: data.suggestions && data.suggestions.length > 0 ? data.suggestions : [
          'Vì sao điều này quan trọng?',
          'Tôi có thể làm điều đó như thế nào?',
          'Có ví dụ thực tế không?'
        ],
        recommendedArticles: data.recommendedArticles || []
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.warn('Network call failed, using client universal answer engine:', err);
      const fallbackResult = generateUniversalAnswer(userMsgText, historyPayload, articleContextData);
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        text: fallbackResult.answer,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        suggestions: fallbackResult.suggestions,
        recommendedArticles: fallbackResult.recommendedArticles
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50 animate-bounce-subtle">
        <button
          onClick={() => {
            setIsOpen(true);
            setIsMinimized(false);
          }}
          className="px-4 py-3 bg-[#2C3E2D] hover:bg-[#3A4F3B] text-white font-bold text-xs sm:text-sm rounded-full shadow-2xl border-2 border-[#8DA399] flex items-center gap-2.5 transition-all hover:scale-105"
        >
          <div className="w-6 h-6 rounded-full bg-[#8DA399] text-[#2C3E2D] flex items-center justify-center font-black">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <span>Trợ lý AI Trạm Xanh</span>
          <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
        </button>
      </div>
    );
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-[#2C3E2D] text-white px-4 py-2.5 rounded-2xl shadow-xl border border-[#8DA399] flex items-center gap-3">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsMinimized(false)}>
            <Sparkles className="w-4 h-4 text-[#8DA399]" />
            <span className="text-xs font-bold font-serif">AI Trạm Xanh (Đang thu nhỏ)</span>
          </div>
          <div className="flex items-center gap-1 border-l border-[#8DA399]/40 pl-2">
            <button
              onClick={() => setIsMinimized(false)}
              className="p-1 hover:bg-[#3A4F3B] rounded text-gray-300"
              title="Phóng to"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-[#3A4F3B] rounded text-gray-300"
              title="Đóng"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[92vw] sm:w-[420px] max-h-[85vh] h-[540px] bg-white border border-[#EAE3D2] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn font-sans">
      
      {/* Top Header */}
      <div className="bg-[#2C3E2D] text-[#FDFCF8] px-4 py-3 flex items-center justify-between border-b border-[#3A4F3B] flex-shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-full bg-[#8DA399] text-[#2C3E2D] flex items-center justify-center font-bold flex-shrink-0">
            <Bot className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-serif text-sm font-bold truncate">AI Trạm Xanh 🌿</h3>
            <span className="text-[10px] text-[#8DA399] block truncate font-light">Trợ lý đọc & sống xanh thông minh</span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {onOpenFullAi && (
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenFullAi(articleContext || undefined);
              }}
              className="p-1.5 hover:bg-[#3A4F3B] rounded-lg text-xs font-bold text-[#8DA399] hover:text-white transition-colors flex items-center gap-1"
              title="Mở giao diện đầy đủ"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1.5 hover:bg-[#3A4F3B] rounded-lg text-gray-300 hover:text-white transition-colors"
            title="Thu nhỏ"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-[#3A4F3B] rounded-lg text-gray-300 hover:text-white transition-colors"
            title="Đóng"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Context banner if article active */}
      {activeTopicTitle && (
        <div className="bg-[#F5F2EA] px-3.5 py-2 border-b border-[#EAE3D2] text-[11px] text-[#2C3E2D] flex items-center justify-between gap-2 flex-shrink-0">
          <span className="font-bold truncate">📖 Đang đọc: {activeTopicTitle}</span>
        </div>
      )}

      {/* Messages Scroll View */}
      <div className="flex-1 p-3.5 overflow-y-auto space-y-4 bg-[#FDFCF8] text-xs leading-relaxed">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-6 h-6 rounded-full bg-[#2C3E2D] text-[#8DA399] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`max-w-[85%] space-y-2 rounded-xl p-3 ${
                msg.role === 'user'
                  ? 'bg-[#2C3E2D] text-[#FDFCF8] rounded-br-none'
                  : 'bg-white border border-[#EAE3D2] text-[#1C1C1C] rounded-bl-none shadow-sm'
              }`}
            >
              <div className="whitespace-pre-line font-sans">{msg.text}</div>

              {/* Article Recommendations */}
              {msg.role === 'assistant' && msg.recommendedArticles && msg.recommendedArticles.length > 0 && (
                <div className="pt-2 border-t border-gray-100 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-[#2C3E2D]">
                    Bài viết đề xuất:
                  </span>
                  <div className="space-y-2">
                    {msg.recommendedArticles.slice(0, 2).map((art) => (
                      <div
                        key={art.id}
                        className="bg-[#FDFCF8] border border-[#EAE3D2] rounded-lg p-2 flex gap-2 items-center"
                      >
                        <img
                          src={art.coverImage}
                          alt={art.title}
                          className="w-12 h-12 object-cover rounded flex-shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <h5 className="font-serif font-bold text-[11px] line-clamp-1 text-[#2C3E2D]">
                            {art.title}
                          </h5>
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] text-gray-500">{art.readTime}</span>
                            <button
                              onClick={() => {
                                if (onSelectArticle) onSelectArticle(art);
                              }}
                              className="px-2 py-0.5 bg-[#2C3E2D] text-white text-[9px] font-bold rounded flex items-center gap-0.5"
                            >
                              <span>Đọc bài</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Follow ups */}
              {msg.role === 'assistant' && msg.suggestions && msg.suggestions.length > 0 && (
                <div className="pt-2 border-t border-gray-100 space-y-1">
                  <span className="text-[10px] font-bold text-[#2C3E2D]">👉 Tìm hiểu thêm</span>
                  <div className="flex flex-wrap gap-1">
                    {msg.suggestions.map((sug, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(sug)}
                        disabled={isLoading}
                        className="px-2 py-1 text-[10px] bg-[#F5F2EA] hover:bg-[#8DA399] hover:text-white text-[#2C3E2D] font-medium rounded transition-colors"
                      >
                        • {sug}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-[11px] text-[#2C3E2D] bg-[#F5F2EA] p-2.5 rounded-lg border border-[#EAE3D2]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#8DA399]" />
            <span>AI Trạm Xanh đang tư duy...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-2.5 bg-white border-t border-[#EAE3D2] flex gap-2 items-center flex-shrink-0"
      >
        <input
          type="text"
          value={inputPrompt}
          onChange={(e) => setInputPrompt(e.target.value)}
          disabled={isLoading}
          placeholder="Hỏi AI Trạm Xanh..."
          className="flex-1 px-3 py-2 bg-[#FDFCF8] border border-[#EAE3D2] rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#8DA399]"
        />
        <button
          type="submit"
          disabled={!inputPrompt.trim() || isLoading}
          className="p-2 bg-[#2C3E2D] hover:bg-[#3A4F3B] disabled:opacity-40 text-white rounded-lg transition-all"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
};
