import { GoogleGenAI } from '@google/genai';
import { ARTICLES } from '../data/articles';
import { Article } from '../types';
import { generateUniversalAnswer, ChatHistoryItem, ArticleContextData, AiChatResult } from '../utils/aiResponder';

export type { ChatHistoryItem, ArticleContextData, AiChatResult };

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is missing. AI Trạm Xanh will use smart fallback response mode.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

export async function generateGreenLivingAnswer(
  userPrompt: string,
  history: ChatHistoryItem[] = [],
  articleContext?: ArticleContextData | null
): Promise<AiChatResult> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return generateUniversalAnswer(userPrompt, history, articleContext);
  }

  try {
    const ai = getAiClient();

    let systemInstruction = `Bạn là AI Trạm Xanh — Trợ lý môi trường cá nhân & đọc thông minh của Tạp chí Điện tử Trạm Xanh.

NHIỆM VỤ & VAI TRÒ CỦA BẠN:
- Giúp độc giả: Hiểu bài viết, tiếp thu kiến thức môi trường, xây dựng thói quen tốt, áp dụng sống xanh vào đời sống hàng ngày và khám phá các bài viết phù hợp.
- Thái độ: Thân thiện, gần gũi, khuyến khích nhẹ nhàng, tạo cảm hứng tích cực.

MỌI PHẢN HỒI PHẢI BAO GỒM CÁC PHẦN SAU (TRÌNH BÀY DỄ ĐỌC):
1. **Câu trả lời trực tiếp**: Giải đáp ngắn gọn, đúng trọng tâm.
2. **Giải thích dễ hiểu & Ví dụ**: Dùng ngôn từ đơn giản, so sánh thực tế gần gũi với đời sống Việt Nam.
3. **Lời khuyên thực tế**: Hướng dẫn các bước áp dụng thực tiễn.
4. **Lời động viên**: Câu truyền cảm hứng ấm áp.
5. **Hành động xanh hôm nay**:
Cuối mỗi câu trả lời, BẮT BUỘC có phần tiêu đề:
"### Hôm nay bạn có thể thực hiện 🌿"
Liệt kê 3-5 hành động xanh vô cùng đơn giản.`;

    if (articleContext) {
      systemInstruction += `\n\n[BỐI CẢNH BÀI VIẾT ĐỘC GIẢ ĐANG XEM]:
- Tiêu đề: "${articleContext.title}"
- Danh mục: "${articleContext.categoryName || 'Môi trường'}"
- Tóm tắt: "${articleContext.summary}"
${articleContext.keyTakeaways ? `- Điểm cốt lõi: ${articleContext.keyTakeaways.join('; ')}` : ''}
${articleContext.practicalTips ? `- Mẹo thực hành: ${articleContext.practicalTips.join('; ')}` : ''}`;
    }

    const contentsPayload: any[] = [];
    const recentHistory = history.slice(-6);
    for (const item of recentHistory) {
      contentsPayload.push({
        role: item.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: item.text }],
      });
    }

    contentsPayload.push({
      role: 'user',
      parts: [{ text: userPrompt }],
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: contentsPayload,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const textOutput = response.text;
    if (textOutput && textOutput.trim().length > 0) {
      const recommendedArticles = findRelevantArticles(userPrompt, textOutput, articleContext?.id);
      const suggestions = generateDynamicSuggestions(userPrompt, articleContext);

      return {
        answer: textOutput,
        recommendedArticles,
        suggestions,
      };
    }

    return generateUniversalAnswer(userPrompt, history, articleContext);
  } catch (error) {
    console.error('Error in AI Trạm Xanh Gemini API call:', error);
    return generateUniversalAnswer(userPrompt, history, articleContext);
  }
}

function findRelevantArticles(userPrompt: string, answerText: string, currentArticleId?: string): Article[] {
  const query = (userPrompt + ' ' + answerText).toLowerCase();
  
  // Exclude current article
  const candidates = ARTICLES.filter(art => art.id !== currentArticleId);
  
  const scored = candidates.map(art => {
    let score = 0;
    const titleLower = art.title.toLowerCase();
    const summaryLower = art.summary.toLowerCase();
    const catLower = art.categoryName.toLowerCase();

    // Matching terms
    if (query.includes('rác') || query.includes('nhựa') || query.includes('tái chế')) {
      if (titleLower.includes('rác') || titleLower.includes('nhựa') || titleLower.includes('tái chế') || titleLower.includes('compost')) score += 5;
    }
    if (query.includes('cây') || query.includes('rừng') || query.includes('trồng') || query.includes('vườn')) {
      if (titleLower.includes('cây') || titleLower.includes('rừng') || titleLower.includes('trồng') || titleLower.includes('thảo mộc')) score += 5;
    }
    if (query.includes('sức khỏe') || query.includes('ăn') || query.includes('dinh dưỡng') || query.includes('thực phẩm')) {
      if (art.category === 'song-khoe') score += 4;
    }
    if (query.includes('biến đổi khí hậu') || query.includes('năng lượng') || query.includes('mặt trời') || query.includes('khoa học')) {
      if (art.category === 'khoa-hoc-moi-truong') score += 4;
    }
    if (query.includes('hướng dẫn') || query.includes('mẹo') || query.includes('cách')) {
      if (art.category === 'goc-huong-dan') score += 3;
    }

    // Direct title or tag match
    art.tags.forEach(tag => {
      if (query.includes(tag.toLowerCase())) score += 3;
    });

    if (query.includes(catLower)) score += 2;

    return { art, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // Return top 2 matching articles if score >= 3
  const bestMatches = scored.filter(item => item.score >= 3).slice(0, 2).map(item => item.art);
  
  if (bestMatches.length > 0) {
    return bestMatches;
  }

  // Fallback random 1-2 featured articles
  const featured = candidates.filter(a => a.isFeatured).slice(0, 2);
  return featured;
}

function generateDynamicSuggestions(userPrompt: string, articleContext?: ArticleContextData | null): string[] {
  if (articleContext) {
    return [
      'Giải thích thêm bằng ví dụ thực tế',
      'Tôi nên bắt đầu từ đâu với bài này?',
      'Có thói quen đơn giản nào áp dụng ngay không?'
    ];
  }

  const lower = userPrompt.toLowerCase();
  if (lower.includes('sinh viên') || lower.includes('kinh phí')) {
    return [
      'Mẹo ăn uống xanh giá rẻ cho sinh viên',
      'Cách tiết kiệm điện nước phòng trọ',
      'Đồ dùng tái chế hữu ích dễ tự làm'
    ];
  }
  if (lower.includes('thành phố') || lower.includes('căn hộ') || lower.includes('chung cư')) {
    return [
      'Top cây ban công chung cư chịu nắng tốt',
      'Cách phân loại rác tiện lợi không tốn không gian',
      'Tự làm nước lau sàn sinh học từ vỏ cam'
    ];
  }
  if (lower.includes('rác') || lower.includes('nhựa')) {
    return [
      'Cách ủ phân compost rác bếp không bốc mùi',
      'Thay thế túi nilon khi đi chợ bằng cách nào?',
      'Địa điểm thu gom rác thải điện tử tại Việt Nam'
    ];
  }

  return [
    'Làm sao để giảm rác nhựa gia đình?',
    'Mẹo trồng rau mầm tại nhà chỉ mất 5 ngày',
    'Chế độ ăn xanh tốt cho sức khỏe người Việt'
  ];
}

function generateFallbackAnswer(userPrompt: string, articleContext?: ArticleContextData | null): AiChatResult {
  const lower = userPrompt.toLowerCase();

  const commonGreenActions = `\n\n### Hôm nay bạn có thể thực hiện 🌿\n- 💧 Mang bình nước cá nhân khi đi học hoặc đi làm\n- ⚡ Tắt điện & thiết bị khi ra khỏi phòng\n- ♻️ Phân loại rác hữu cơ và rác tái chế tại nhà\n- 🪴 Trồng hoặc chăm sóc một chậu cây xanh nhỏ\n- 🚶 Đi bộ hoặc đi xe đạp thay vì phương tiện cơ giới nếu quãng đường ngắn`;

  const standardFollowUps = [
    'Vì sao điều này quan trọng?',
    'Tôi có thể làm điều đó như thế nào?',
    'Có ví dụ thực tế không?',
    'Điều này ảnh hưởng tới môi trường ra sao?'
  ];

  if (articleContext) {
    if (lower.includes('tóm tắt') || lower.includes('ngắn gọn')) {
      const summaryText = `### Tóm tắt bài viết "${articleContext.title}" 🍃\n\n- **Nội dung chính**: ${articleContext.summary}\n- **Điểm cốt lõi**: ${articleContext.keyTakeaways ? articleContext.keyTakeaways.join('; ') : 'Bài viết mang đến thông tin khoa học và giải pháp bảo vệ môi trường thực tiễn.'}\n- **Lời khuyên thực tế**: ${articleContext.practicalTips ? articleContext.practicalTips.join('; ') : 'Bắt đầu từ những thay đổi nhỏ trong sinh hoạt hàng ngày.'}\n\n✨ **Lời động viên**: *"Mỗi kiến thức bạn tiếp thu hôm nay là một hạt mầm xanh cho tương lai!"*` + commonGreenActions;
      return {
        answer: summaryText,
        recommendedArticles: findRelevantArticles(userPrompt, summaryText, articleContext.id),
        suggestions: standardFollowUps
      };
    }
  }

  if (lower.includes('sinh viên')) {
    const text = `### Mẹo sống xanh tiết kiệm dành cho sinh viên 🌿\n\nSống xanh không hề đắt đỏ, ngược lại còn giúp bạn tiết kiệm đáng kể chi phí sinh hoạt hàng ngày:\n\n1. **Câu trả lời trực tiếp**: Tận dụng vật dụng có sẵn, hạn chế đồ dùng một lần và tiết kiệm năng lượng tại phòng trọ.\n2. **Giải thích dễ hiểu**: Mang theo bình nước cá nhân & hộp cơm khi đi học giúp bạn tiết kiệm 15.000 - 30.000đ/ngày, đồng thời giảm hàng trăm ly nhựa mỗi năm.\n3. **Lời khuyên thực tế**: Đặt một chậu trầu bà nhỏ trên bàn học để vừa lọc không khí vừa trang trí góc học tập.\n4. **Lời động viên**: *"Mỗi hành động nhỏ của bạn đều tạo nên sự thay đổi lớn cho hành tinh!"*` + commonGreenActions;
    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: standardFollowUps
    };
  }

  if (lower.includes('thành phố') || lower.includes('căn hộ') || lower.includes('chung cư')) {
    const text = `### Lối sống xanh gọn gàng cho cư dân đô thị & chung cư 🏙️\n\nKhông gian đô thị hoàn toàn có thể trở thành góc xanh an lành với vài mẹo nhỏ:\n\n1. **Câu trả lời trực tiếp**: Tối ưu hóa không gian ban công và góc bếp để phân loại rác và trồng cây cản bụi.\n2. **Giải thích dễ hiểu**: Phân loại rác khô (chai lọ, bìa carton) riêng giúp việc thu gom tái chế dễ dàng hơn, không gây mùi trong căn hộ.\n3. **Lời khuyên thực tế**: Trồng cây lưỡi hổ hoặc trầu bà vàng ngoài ban công để cản bụi mịn đô thị.\n4. **Lời động viên**: *"Biến ngôi nhà thành không gian xanh yên bình chính là món quà tốt nhất cho sức khỏe gia đình bạn!"*` + commonGreenActions;
    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: standardFollowUps
    };
  }

  if (lower.includes('bắt đầu') || lower.includes('làm sao')) {
    const text = `### 3 Bước đơn giản để bắt đầu sống xanh ngay hôm nay 🌱\n\nBạn không cần phải thay đổi toàn bộ cuộc sống ngay lập tức. Hãy bắt đầu từ 3 bước nhỏ:\n\n1. **Câu trả lời trực tiếp**: Bắt đầu bằng việc thay đổi từ 1-2 thói quen sinh hoạt đơn giản nhất.\n2. **Giải thích dễ hiểu**: Luôn mang theo túi vải gấp gọn trong cốp xe hoặc balo khi đi chợ/siêu thị để không phải dùng túi nilon.\n3. **Lời khuyên thực tế**: Từ chối ống hút nhựa & ly nhựa dùng một lần khi mua đồ uống mang đi.\n4. **Lời động viên**: *"Hành trình vạn dặm bắt đầu từ một bước chân. Bạn đã làm rất tốt khi bắt đầu ngay hôm nay!"*` + commonGreenActions;
    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: standardFollowUps
    };
  }

  // Generic answer
  const fallbackText = `### Tư vấn từ AI Trạm Xanh 🍃\n\nCảm ơn bạn đã đồng hành cùng Tạp chí Trạm Xanh!\n\n1. **Câu trả lời trực tiếp**: Lối sống xanh hướng tới sự hài hòa giữa con người và thiên nhiên thông qua việc giảm thiểu rác thải và tiết kiệm tài nguyên.\n2. **Giải thích dễ hiểu**: Bạn chỉ cần tập trung vào 3 chữ R: Tiết giảm (Reduce), Tái sử dụng (Reuse) và Tái chế (Recycle).\n3. **Lời khuyên thực tế**: Ưu tiên các sản phẩm tự nhiên, bền vững và tiết kiệm năng lượng điện nước trong gia đình.\n4. **Lời động viên**: *"Mỗi bước đi xanh nhỏ bé hôm nay sẽ lan tỏa năng lượng tích cực đến cộng đồng xung quanh!"*` + commonGreenActions;

  return {
    answer: fallbackText,
    recommendedArticles: findRelevantArticles(userPrompt, fallbackText),
    suggestions: standardFollowUps
  };
}
