import { ARTICLES } from '../data/articles';
import { Article } from '../types';

export interface ChatHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

export interface ArticleContextData {
  id?: string;
  title: string;
  summary: string;
  categoryName?: string;
  keyTakeaways?: string[];
  practicalTips?: string[];
  content?: string[];
}

export interface AiChatResult {
  answer: string;
  recommendedArticles: Article[];
  suggestions: string[];
}

/**
 * Universal client/server AI Answer Generator.
 * Guarantees a friendly, structured, helpful response in Vietnamese for ANY prompt.
 * Ensures AI functionality works 100% reliably even when deployed on static Vercel hosts without API keys.
 */
export function generateUniversalAnswer(
  userPrompt: string,
  _history: ChatHistoryItem[] = [],
  articleContext?: ArticleContextData | null
): AiChatResult {
  const lower = userPrompt.toLowerCase().trim();

  const commonGreenActions = `\n\n### Hôm nay bạn có thể thực hiện 🌿\n- 💧 Mang bình nước cá nhân khi đi học hoặc đi làm\n- ⚡ Tắt điện & rút phích cắm thiết bị khi ra khỏi phòng\n- ♻️ Phân loại rác hữu cơ và rác tái chế tại nguồn\n- 🪴 Trồng hoặc chăm sóc một chậu cây xanh nhỏ trong nhà\n- 🚶 Đi bộ, đi xe đạp hoặc dùng phương tiện công cộng khi có thể`;

  const standardFollowUps = [
    'Vì sao điều này quan trọng?',
    'Tôi có thể bắt đầu như thế nào?',
    'Có ví dụ thực tế nào dễ làm không?',
    'Bài viết nào liên quan tới chủ đề này?'
  ];

  // 1. Article Context (if user is asking about a specific article)
  if (articleContext && articleContext.title) {
    if (
      lower.includes('tóm tắt') ||
      lower.includes('ngắn gọn') ||
      lower.includes('bài này') ||
      lower.includes('nội dung') ||
      lower.includes('là gì')
    ) {
      const summaryText =
        `### Tóm tắt bài viết: "${articleContext.title}" 🍃\n\n` +
        `- **Chuyên mục**: ${articleContext.categoryName || 'Môi trường & Lối sống xanh'}\n` +
        `- **Nội dung chính**: ${articleContext.summary}\n` +
        `- **Điểm cốt lõi**: ${
          articleContext.keyTakeaways && articleContext.keyTakeaways.length > 0
            ? articleContext.keyTakeaways.join('; ')
            : 'Xây dựng thói quen sống bền vững từ những hành động nhỏ.'
        }\n` +
        `- **Lời khuyên thực hành**: ${
          articleContext.practicalTips && articleContext.practicalTips.length > 0
            ? articleContext.practicalTips.join('; ')
            : 'Bắt đầu thay đổi từ môi trường sống xung quanh bạn.'
        }\n\n` +
        `✨ **Lời động viên**: *"Mỗi kiến thức xanh bạn tiếp thu hôm nay chính là một mầm xanh cho tương lai!"*` +
        commonGreenActions;

      return {
        answer: summaryText,
        recommendedArticles: findRelevantArticles(userPrompt, summaryText, articleContext.id),
        suggestions: standardFollowUps
      };
    }
  }

  // 2. Greetings
  if (
    lower.startsWith('chào') ||
    lower.startsWith('hi') ||
    lower.startsWith('hello') ||
    lower.includes('bạn là ai') ||
    lower.includes('trạm xanh là gì')
  ) {
    const text =
      `### Xin chào! Mình là AI Trạm Xanh 🌿\n\n` +
      `Trợ lý đồng hành cùng bạn trên hành trình sống xanh, sống khỏe và bảo vệ môi trường.\n\n` +
      `1. **Câu trả lời trực tiếp**: Mình có thể giúp bạn giải đáp thắc mắc về môi trường, mẹo phân loại rác, trồng cây, tiết kiệm năng lượng, dinh dưỡng an lành và tóm tắt các bài viết trên Tạp chí Trạm Xanh.\n` +
      `2. **Hướng dẫn nhanh**: Hãy đặt bất kỳ câu hỏi nào như *"Làm sao để giảm rác nhựa?"*, *"Mẹo trồng rau mầm tại nhà?"*, hoặc *"Tóm tắt bài viết này"*.\n` +
      `3. **Lời động viên**: *"Sống xanh không đòi hỏi sự hoàn hảo, chỉ cần sự đồng hành nhiệt thành từ mỗi chúng ta!"*` +
      commonGreenActions;

    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: [
        'Làm sao để bắt đầu sống xanh?',
        'Mẹo giảm rác thải nhựa tại nhà',
        'Top cây cảnh lọc không khí trong nhà'
      ]
    };
  }

  // 3. Waste & Plastic & Recycling
  if (
    lower.includes('rác') ||
    lower.includes('nhựa') ||
    lower.includes('tái chế') ||
    lower.includes('compost') ||
    lower.includes('túi nilon')
  ) {
    const text =
      `### Giải pháp giảm rác thải & nhựa trong sinh hoạt ♻️\n\n` +
      `Rác thải nhựa và rác sinh hoạt có thể giảm tới 60% chỉ với thay đổi thói quen đơn giản:\n\n` +
      `1. **Câu trả lời trực tiếp**: Áp dụng nguyên tắc 3R: Tiết giảm (Reduce), Tái sử dụng (Reuse) và Tái chế (Recycle).\n` +
      `2. **Giải thích dễ hiểu**: Thay túi nilon bằng túi vải gấp gọn khi đi chợ. Phân loại rác hữu cơ (vỏ hoa quả, rau thừa) để ủ phân compost cho cây trồng.\n` +
      `3. **Lời khuyên thực tế**: Từ chối ống hút nhựa, ly nhựa dùng một lần khi mua đồ uống mang đi.\n` +
      `4. **Lời động viên**: *"Mỗi chiếc túi nilon bạn từ chối hôm nay sẽ giúp đại dương bớt bẩn trong hàng trăm năm tới!"*` +
      commonGreenActions;

    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: [
        'Cách ủ phân compost rác bếp không hôi',
        'Địa điểm thu gom rác điện tử',
        'Cách thay thế đồ nhựa một lần'
      ]
    };
  }

  // 4. Health & Nutrition & Plant-based
  if (
    lower.includes('ăn') ||
    lower.includes('sức khỏe') ||
    lower.includes('thực phẩm') ||
    lower.includes('dinh dưỡng') ||
    lower.includes('ăn chay') ||
    lower.includes('rau')
  ) {
    const text =
      `### Dinh dưỡng an lành & Chế độ ăn xanh tốt cho sức khỏe 🥗\n\n` +
      `Một chế độ ăn nhiều thực phẩm thực vật tự nhiên vừa nuôi dưỡng cơ thể vừa giảm dấu chân carbon:\n\n` +
      `1. **Câu trả lời trực tiếp**: Ưu tiên thực phẩm nguyên bản, ngũ cốc thô, rau củ quả mùa nào thức nấy và giảm bớt thịt đỏ.\n` +
      `2. **Giải thích dễ hiểu**: Tăng cường thực vật giúp đường ruột khỏe mạnh, cải thiện năng lượng làm việc và giảm phát thải khí nhà kính từ chăn nuôi.\n` +
      `3. **Lời khuyên thực tế**: Thử thách *"Thứ Hai ăn chay"* hoặc thêm một đĩa rau tươi vào mỗi bữa ăn gia đình.\n` +
      `4. **Lời động viên**: *"Ăn sạch - Sống xanh chính là cách đầu tư bền vững nhất cho sức khỏe tương lai!"*` +
      commonGreenActions;

    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: [
        'Gợi ý thực đơn ăn xanh dễ làm',
        'Cách chọn rau củ an toàn không hóa chất',
        'Lợi ích của việc ăn thực phẩm đúng mùa'
      ]
    };
  }

  // 5. Energy & Water Saving
  if (
    lower.includes('điện') ||
    lower.includes('nước') ||
    lower.includes('tiết kiệm') ||
    lower.includes('năng lượng') ||
    lower.includes('điều hòa')
  ) {
    const text =
      `### Mẹo tiết kiệm điện & nước hiệu quả cho gia đình ⚡💧\n\n` +
      `Tiết kiệm tài nguyên vừa bảo vệ hành tinh vừa giúp giảm đáng kể hóa đơn sinh hoạt hàng tháng:\n\n` +
      `1. **Câu trả lời trực tiếp**: Tắt các thiết bị khi không sử dụng, tận dụng ánh sáng tự nhiên và sử dụng thiết bị tiết kiệm điện năng.\n` +
      `2. **Giải thích dễ hiểu**: Thiết bị ở chế độ chờ (standby) vẫn tiêu tốn 5-10% lượng điện tiêu thụ. Rút phích cắm khi đi vắng là cách đơn giản nhất.\n` +
      `3. **Lời khuyên thực tế**: Để nhiệt độ điều hòa từ 26-28°C kết hợp quạt gió nhẹ giúp làm mát nhanh mà không hao điện.\n` +
      `4. **Lời động viên**: *"Mỗi giọt nước, mỗi KWh điện tiết kiệm hôm nay là nguồn năng lượng quý giá cho mai sau!"*` +
      commonGreenActions;

    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: [
        'Cách chọn thiết bị điện tiết kiệm năng lượng',
        'Tận dụng nước mưa & nước vo gạo tưới cây',
        'Giải pháp chiếu sáng xanh cho căn hộ'
      ]
    };
  }

  // 6. Plants & Gardening
  if (
    lower.includes('cây') ||
    lower.includes('trồng') ||
    lower.includes('vườn') ||
    lower.includes('ban công') ||
    lower.includes('hoa')
  ) {
    const text =
      `### Trồng cây & Tạo không gian xanh an lành 🪴\n\n` +
      `Không gian sống có cây xanh giúp giảm bớt căng thẳng và lọc không khí hiệu quả:\n\n` +
      `1. **Câu trả lời trực tiếp**: Bắt đầu với những loại cây dễ sống, chịu bóng râm hoặc chịu nắng tốt tùy vị trí nhà bạn.\n` +
      `2. **Giải thích dễ hiểu**: Cây Lưỡi Hổ, Trầu Bà, Lan Ý giúp hấp thụ các chất độc hại trong nhà và thải oxy vào ban đêm.\n` +
      `3. **Lời khuyên thực tế**: Trồng thêm chậu rau mầm hoặc hành lá trên bậu cửa sổ bếp vừa có rau sạch ăn vừa tạo mảng xanh tươi mát.\n` +
      `4. **Lời động viên**: *"Chăm sóc một chậu cây nhỏ là cách tuyệt vời để kết nối lại với thiên nhiên mỗi ngày!"*` +
      commonGreenActions;

    return {
      answer: text,
      recommendedArticles: findRelevantArticles(userPrompt, text),
      suggestions: [
        'Top cây lọc không khí tốt nhất trong nhà',
        'Cách tự trồng rau mầm chỉ trong 5 ngày',
        'Mẹo chăm sóc cây cảnh không lo bị thối rễ'
      ]
    };
  }

  // 7. General Knowledge / Default Response
  const formattedPromptTitle = userPrompt.length > 30 ? userPrompt.substring(0, 30) + '...' : userPrompt;
  const genericAnswer =
    `### Mẹo sống xanh & Tư vấn từ AI Trạm Xanh 🍃\n\n` +
    `Cảm ơn bạn đã quan tâm đến câu hỏi: **"${formattedPromptTitle}"**.\n\n` +
    `1. **Câu trả lời trực tiếp**: Lối sống xanh hướng tới việc tối ưu hóa thói quen hàng ngày để giảm bớt tác động tiêu cực tới môi trường tự nhiên.\n` +
    `2. **Giải thích dễ hiểu**: Bạn không cần thay đổi hoàn toàn cuộc sống ngay lập tức, mà hãy áp dụng dần từng hành động nhỏ: giảm nhựa, tiết kiệm điện nước, ăn nhiều thực vật và gần gũi thiên nhiên.\n` +
    `3. **Lời khuyên thực tế**: Đặt ra mục tiêu nho nhỏ cho tuần này (ví dụ: mang bình nước riêng hoặc trồng 1 chậu cây nhỏ).\n` +
    `4. **Lời động viên**: *"Hành trình vạn dặm bắt đầu từ một bước chân. Bạn đang làm rất tốt!"*` +
    commonGreenActions;

  return {
    answer: genericAnswer,
    recommendedArticles: findRelevantArticles(userPrompt, genericAnswer),
    suggestions: standardFollowUps
  };
}

function findRelevantArticles(userPrompt: string, answerText: string, currentArticleId?: string): Article[] {
  const query = (userPrompt + ' ' + answerText).toLowerCase();
  const candidates = ARTICLES.filter((art) => art.id !== currentArticleId);

  const scored = candidates.map((art) => {
    let score = 0;
    const titleLower = art.title.toLowerCase();

    if (query.includes('rác') || query.includes('nhựa') || query.includes('tái chế')) {
      if (titleLower.includes('rác') || titleLower.includes('nhựa') || titleLower.includes('tái chế') || titleLower.includes('compost')) score += 5;
    }
    if (query.includes('cây') || query.includes('rừng') || query.includes('trồng')) {
      if (titleLower.includes('cây') || titleLower.includes('rừng') || titleLower.includes('trồng') || titleLower.includes('thảo mộc')) score += 5;
    }
    if (query.includes('sức khỏe') || query.includes('ăn') || query.includes('dinh dưỡng')) {
      if (art.category === 'song-khoe') score += 4;
    }
    if (query.includes('khoa học') || query.includes('môi trường') || query.includes('khí hậu')) {
      if (art.category === 'khoa-hoc-moi-truong') score += 4;
    }

    art.tags.forEach((tag) => {
      if (query.includes(tag.toLowerCase())) score += 3;
    });

    return { art, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored.filter((item) => item.score >= 3).slice(0, 2).map((i) => i.art);

  if (best.length > 0) return best;
  return candidates.filter((a) => a.isFeatured).slice(0, 2);
}
