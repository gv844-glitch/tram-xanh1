import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Article } from '../types';
import { generateUniversalAnswer } from '../utils/aiResponder';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Copy, 
  Check, 
  RefreshCw, 
  BookOpen, 
  X, 
  Clock, 
  ArrowRight,
  Compass,
  FileText,
  UserCheck,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

interface AiAssistantViewProps {
  articleContext?: Article | string | null;
  initialQuery?: string | null;
  onClearInitialQuery?: () => void;
  onClearArticleContext?: () => void;
  onSelectArticle?: (article: Article) => void;
}

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({
  articleContext,
  initialQuery,
  onClearInitialQuery,
  onClearArticleContext,
  onSelectArticle
}) => {
  // Normalize articleContext to Article object if passed as string topic
  const activeArticleObj = typeof articleContext === 'object' && articleContext !== null ? articleContext : null;
  const activeTopicTitle = typeof articleContext === 'string' ? articleContext : activeArticleObj?.title || null;

  const defaultWelcomeText = activeTopicTitle
    ? `Xin chào!\nMình là AI Trạm Xanh 🌿\n\nMình đã ghi nhận bạn đang xem bài viết:\n"${activeTopicTitle}"\n\nMình có thể giúp bạn:\n• 🌱 Tóm tắt bài viết này\n• 📖 Giải thích dễ hiểu hơn\n• 💡 Những điều quan trọng nhất\n• ✅ Bạn nên bắt đầu từ đâu?\n• ♻ Gợi ý việc làm hôm nay từ bài viết\n\nBạn muốn tìm hiểu điều gì từ bài viết này?`
    : `Xin chào!\nMình là AI Trạm Xanh 🌿\n\nMình có thể giúp bạn:\n• Giải thích bài viết\n• Trả lời câu hỏi về môi trường\n• Tư vấn sống xanh\n• Gợi ý những bài viết phù hợp\n\nBạn muốn tìm hiểu điều gì hôm nay?`;

  const defaultSuggestions = activeTopicTitle
    ? [
        '🌱 Tóm tắt bài viết',
        '📖 Giải thích dễ hiểu hơn',
        '💡 Điều quan trọng nhất',
        '✅ Tôi nên bắt đầu từ đâu?',
        '♻ Gợi ý việc làm hôm nay',
        '📚 Bài viết liên quan'
      ]
    : [
        '🌱 Làm sao bắt đầu sống xanh?',
        '♻ Cách giảm rác nhựa?',
        '🌳 Vì sao cần bảo vệ rừng?',
        '🥗 Ăn uống xanh là gì?',
        '⚡ Làm sao tiết kiệm điện?'
      ];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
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
    scrollToBottom();
  }, [messages, isLoading]);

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

    // Prepare multi-turn history payload
    const historyPayload = messages.slice(-8).map((m) => ({
      role: m.role,
      text: m.text
    }));

    // Prepare article context payload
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

      if (!response.ok) {
        throw new Error('API Endpoint unreachable or returned error');
      }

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

  // Handle initialQuery auto-execution if present
  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      handleSendMessage(initialQuery);
      if (onClearInitialQuery) onClearInitialQuery();
    }
  }, [initialQuery]);

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Default preset suggested questions
  const presetSuggestedQuestions = [
    '🌱 Làm sao bắt đầu sống xanh?',
    '♻ Cách giảm rác nhựa?',
    '🌳 Vì sao cần bảo vệ rừng?',
    '🥗 Ăn uống xanh là gì?',
    '💧 Làm sao tiết kiệm nước?',
    '⚡ Làm sao tiết kiệm điện?',
    '🌍 Biến đổi khí hậu là gì?'
  ];

  // Personal guidance prompts
  const personalGuidancePrompts = [
    { label: 'Tôi muốn sống xanh nhưng không biết bắt đầu.', prompt: 'Tôi muốn sống xanh nhưng không biết bắt đầu. Nhờ AI Trạm Xanh hướng dẫn 3 bước đơn giản nhất.' },
    { label: 'Tôi là sinh viên (kinh phí có hạn).', prompt: 'Tôi là sinh viên sống ở trọ, kinh phí có hạn. Có những thói quen sống xanh tiết kiệm nào phù hợp?' },
    { label: 'Tôi sống ở căn hộ thành phố.', prompt: 'Tôi sống ở chung cư thành phố. Hướng dẫn cách phân loại rác và trồng cây ban công tối ưu không gian.' },
    { label: 'Tôi có ít thời gian, rất bận rộn.', prompt: 'Tôi là người bận rộn, có ít thời gian. Chia sẻ các thói quen sống xanh chỉ mất 5 phút mỗi ngày.' },
    { label: 'Tôi muốn giảm rác nhựa gia đình.', prompt: 'Tôi muốn giảm rác thải nhựa trong gia đình. Nhờ AI Trạm Xanh liệt kê danh sách đồ thay thế hạt nhựa.' }
  ];

  // Article Quick Action Prompts
  const articleQuickActions = [
    { label: '🌱 Tóm tắt bài viết', query: 'Tóm tắt bài viết' },
    { label: '📖 Giải thích dễ hiểu hơn', query: 'Giải thích dễ hiểu hơn' },
    { label: '💡 Điều quan trọng nhất', query: 'Những điều quan trọng nhất trong bài viết này' },
    { label: '✅ Tôi nên bắt đầu từ đâu?', query: 'Tôi nên bắt đầu từ đâu sau khi đọc bài này?' },
    { label: '♻ Gợi ý việc làm hôm nay', query: 'Gợi ý việc làm hôm nay từ bài viết này' },
    { label: '📚 Bài viết liên quan', query: 'Gợi ý các bài viết liên quan đến chủ đề này' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 animate-fadeIn">
      
      {/* Header Info Banner */}
      <div className="bg-[#2C3E2D] text-[#FDFCF8] p-6 sm:p-8 rounded-2xl shadow-xl relative overflow-hidden border border-[#3A4F3B]">
        <div className="absolute top-0 right-0 transform translate-x-6 -translate-y-6 w-48 h-48 bg-[#8DA399]/20 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#8DA399]/30 rounded-full text-[#8DA399] text-xs font-bold uppercase tracking-wider border border-[#8DA399]/40">
            <Sparkles className="w-3.5 h-3.5" /> Trợ lý Tri thức Trạm Xanh
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            AI Trạm Xanh
          </h1>
          <p className="text-sm text-[#FDFCF8]/80 font-light max-w-2xl leading-relaxed">
            Người bạn đồng hành thông minh giải đáp mọi thắc mắc về sống xanh, phân loại rác, năng lượng tái tạo, tư vấn cá nhân hóa và hỗ trợ phân tích bài viết.
          </p>
        </div>
      </div>

      {/* Active Article Context Bar (When reading an article) */}
      {activeTopicTitle && (
        <div className="bg-[#F5F2EA] border-2 border-[#8DA399] p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm animate-fadeIn">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-[#2C3E2D] text-[#8DA399] rounded-xl flex-shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <span className="text-[10px] uppercase font-bold text-[#8DA399] tracking-wider block">
                Đang hỗ trợ đọc bài viết
              </span>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#2C3E2D] line-clamp-1">
                {activeTopicTitle}
              </h3>
              <p className="text-xs text-gray-600">
                AI Trạm Xanh sẵn sàng tóm tắt, giải thích khái niệm hoặc đưa ra lời khuyên từ bài viết này.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {onClearArticleContext && (
              <button
                onClick={onClearArticleContext}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#2C3E2D] hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors border border-gray-200"
              >
                <X className="w-3.5 h-3.5" />
                <span>Thoát bối cảnh</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Quick Action Chips for Article Reading Context */}
      {activeTopicTitle && (
        <div className="space-y-2">
          <span className="text-xs font-bold text-[#2C3E2D] uppercase tracking-wider flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-[#8DA399]" />
            Hỏi nhanh về bài viết này:
          </span>
          <div className="flex flex-wrap gap-2">
            {articleQuickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(action.query)}
                disabled={isLoading}
                className="px-3.5 py-2 bg-white border border-[#8DA399] hover:bg-[#2C3E2D] hover:text-white text-[#2C3E2D] text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#8DA399]" />
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Personalized Situation Questions Section */}
      {!activeTopicTitle && (
        <div className="space-y-3">
          <span className="text-xs font-bold text-[#2C3E2D] uppercase tracking-wider flex items-center gap-1.5">
            <UserCheck className="w-4 h-4 text-[#8DA399]" />
            Tư vấn lối sống cá nhân hóa:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {personalGuidancePrompts.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(item.prompt)}
                disabled={isLoading}
                className="p-3 bg-white border border-[#EAE3D2] hover:border-[#8DA399] rounded-xl text-left hover:bg-[#F5F2EA] transition-all shadow-sm group"
              >
                <span className="text-xs font-bold text-[#2C3E2D] font-serif block group-hover:text-[#3A4F3B]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic Suggested Questions Bar */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-[#2C3E2D] uppercase tracking-wider flex items-center gap-1.5">
          <Compass className="w-4 h-4 text-[#8DA399]" />
          Câu hỏi gợi ý phổ biến:
        </span>
        <div className="flex flex-wrap gap-2">
          {presetSuggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              disabled={isLoading}
              className="px-3 py-1.5 bg-white border border-[#EAE3D2] hover:border-[#8DA399] hover:bg-[#F5F2EA] text-[#2C3E2D] text-xs font-medium rounded-full transition-all shadow-sm"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Conversation Container */}
      <div className="bg-white border border-[#EAE3D2] rounded-2xl shadow-sm overflow-hidden flex flex-col h-[580px] relative">
        
        {/* Chat Messages Scroll Log */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6 bg-[#FDFCF8]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 sm:gap-4 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {/* Bot Avatar */}
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#2C3E2D] text-[#8DA399] flex items-center justify-center flex-shrink-0 border border-[#3A4F3B] shadow-sm">
                  <Bot className="w-5 h-5" />
                </div>
              )}

              <div
                className={`max-w-[88%] sm:max-w-[82%] space-y-3 rounded-2xl p-4 sm:p-5 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#2C3E2D] text-[#FDFCF8] rounded-br-none shadow-sm'
                    : 'bg-white border border-[#EAE3D2] text-[#1C1C1C] rounded-bl-none shadow-sm'
                }`}
              >
                {/* Meta Header */}
                <div className="flex items-center justify-between gap-4 pb-1 border-b border-gray-100 text-[10px] opacity-70">
                  <span className="font-bold uppercase tracking-wider">
                    {msg.role === 'user' ? 'Bạn' : 'AI Trạm Xanh'}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Formatted Text Content */}
                <div className="whitespace-pre-line font-sans space-y-2 leading-relaxed">
                  {msg.text}
                </div>

                {/* Interactive Recommended Article Cards */}
                {msg.role === 'assistant' && msg.recommendedArticles && msg.recommendedArticles.length > 0 && (
                  <div className="pt-3 border-t border-gray-100 space-y-3">
                    <span className="text-xs font-bold text-[#2C3E2D] uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-[#8DA399]" />
                      Bài viết đề xuất từ Trạm Xanh:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {msg.recommendedArticles.map((art) => (
                        <div
                          key={art.id}
                          className="bg-[#FDFCF8] border border-[#EAE3D2] hover:border-[#8DA399] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all p-3 flex flex-col justify-between"
                        >
                          <div className="space-y-2">
                            <div className="h-28 overflow-hidden rounded-lg relative bg-[#2C3E2D]">
                              <img
                                src={art.coverImage || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80'}
                                alt={art.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                  (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80';
                                }}
                              />
                              <div className="absolute top-2 left-2">
                                <span className="px-2 py-0.5 bg-[#2C3E2D] text-white text-[9px] font-extrabold uppercase tracking-widest rounded shadow">
                                  {art.categoryName}
                                </span>
                              </div>
                            </div>

                            <h4 className="font-serif text-xs font-bold text-[#2C3E2D] line-clamp-2 leading-snug">
                              {art.title}
                            </h4>

                            <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                              <Clock className="w-3 h-3 text-[#8DA399]" />
                              <span>{art.readTime}</span>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-gray-100 mt-2 flex justify-end">
                            <button
                              onClick={() => onSelectArticle && onSelectArticle(art)}
                              className="px-3.5 py-1.5 bg-[#2C3E2D] hover:bg-[#3A4F3B] text-white text-xs font-bold rounded-lg transition-all shadow-sm flex items-center gap-1.5"
                            >
                              <span>Đọc bài viết</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions & Smart Follow-Up Suggestions */}
                {msg.role === 'assistant' && (
                  <div className="pt-3 border-t border-gray-100 space-y-3">
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2C3E2D] hover:text-[#8DA399] transition-colors"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-600" />
                            <span>Đã sao chép</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Sao chép câu trả lời</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Smart Follow-Up Chips */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-xs font-bold text-[#2C3E2D] flex items-center gap-1">
                          <span>👉 Tìm hiểu thêm</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.suggestions.map((sug, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleSendMessage(sug)}
                              disabled={isLoading}
                              className="px-3 py-1.5 text-xs bg-[#F5F2EA] hover:bg-[#8DA399] hover:text-white text-[#2C3E2D] font-semibold rounded-lg border border-[#EAE3D2] transition-colors flex items-center gap-1"
                            >
                              <span>• {sug}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* User Avatar */}
              {msg.role === 'user' && (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#8DA399] text-[#2C3E2D] flex items-center justify-center flex-shrink-0 font-bold text-xs shadow-sm">
                  <User className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}

          {/* Typing & Loading Indicator */}
          {isLoading && (
            <div className="flex items-center gap-3 text-xs text-[#2C3E2D] bg-[#F5F2EA] p-3.5 rounded-xl max-w-md border border-[#EAE3D2] animate-pulse">
              <RefreshCw className="w-4 h-4 animate-spin text-[#8DA399]" />
              <div className="space-y-0.5">
                <span className="font-bold block">AI Trạm Xanh đang tư duy...</span>
                <span className="text-[11px] text-gray-600 block">Đang tổng hợp thông tin chuẩn xác & tư vấn dành riêng cho bạn.</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form Bar (Pinned at bottom, always visible) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 bg-white border-t border-[#EAE3D2] flex gap-2 items-center sticky bottom-0 z-10"
        >
          <input
            type="text"
            value={inputPrompt}
            onChange={(e) => setInputPrompt(e.target.value)}
            disabled={isLoading}
            placeholder="Đặt câu hỏi cho AI Trạm Xanh về sống xanh, môi trường..."
            className="flex-1 px-4 py-2.5 bg-[#FDFCF8] border border-[#EAE3D2] rounded-xl text-sm text-[#1C1C1C] focus:outline-none focus:ring-2 focus:ring-[#8DA399] placeholder-gray-400 font-medium"
          />
          <button
            type="submit"
            disabled={!inputPrompt.trim() || isLoading}
            className="px-5 py-2.5 bg-[#2C3E2D] hover:bg-[#3A4F3B] disabled:opacity-40 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center gap-2 flex-shrink-0 shadow-sm"
          >
            <span>Gửi</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>

    </div>
  );
};
