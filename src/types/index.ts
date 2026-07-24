export type CategoryId = 
  | 'song-khoe' 
  | 'loi-song-xanh' 
  | 'thien-nhien' 
  | 'khoa-hoc-moi-truong' 
  | 'goc-huong-dan';

export type NavTab = 
  | 'trang-chu' 
  | CategoryId 
  | 'ai-tram-xanh'
  | 'da-luu';

export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface ArticleSection {
  id: string;
  title: string;
  content: string[];
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string[];
  sections?: ArticleSection[];
  category: CategoryId;
  categoryName: string;
  author: Author;
  publishDate: string;
  readTime: string;
  coverImage: string;
  tags: string[];
  isFeatured?: boolean;
  isLatest?: boolean;
  isPopular?: boolean;
  keyTakeaways?: string[];
  quote?: {
    text: string;
    author?: string;
  };
  practicalTips?: string[];
  difficultyLevel?: 'Dễ làm' | 'Trung bình' | 'Nâng cao';
  materialsNeeded?: string[];
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  slug: string;
  description: string;
  image: string;
  articleCount: number;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestions?: string[];
  recommendedArticles?: Article[];
  relatedArticleIds?: string[];
}

export interface ReadingHistoryItem {
  articleId: string;
  timestamp: number;
  progressPercent: number; // 0 - 100
}
