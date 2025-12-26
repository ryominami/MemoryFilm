// MemoryFilm - テンプレート定義
import { VideoTemplate, TemplateCategory, VideoStyle, TransitionType, FilterType } from '@/types';

export const TEMPLATES: VideoTemplate[] = [
  // 誕生日系
  {
    id: 'birthday-1st',
    name: '1歳のお誕生日',
    description: '初めてのお誕生日を華やかにお祝い',
    thumbnailUri: 'templates/birthday-1st-thumb.jpg',
    previewUri: 'templates/birthday-1st-preview.mp4',
    style: 'birthday',
    category: 'birthday',
    transitions: ['heart', 'star', 'fade'],
    filter: 'warm',
    musicId: 'birthday-happy',
    isPremium: false,
    usageCount: 15420,
  },
  {
    id: 'birthday-party',
    name: 'バースデーパーティー',
    description: 'ポップで楽しいパーティー風',
    thumbnailUri: 'templates/birthday-party-thumb.jpg',
    style: 'birthday',
    category: 'birthday',
    transitions: ['bubble', 'zoom', 'slide'],
    filter: 'bright',
    musicId: 'birthday-pop',
    isPremium: false,
    usageCount: 12350,
  },

  // 月齢・マンスリー系
  {
    id: 'monthly-simple',
    name: 'マンスリーフォト',
    description: 'シンプルで上品な月齢記録',
    thumbnailUri: 'templates/monthly-simple-thumb.jpg',
    style: 'milestone',
    category: 'monthly',
    transitions: ['fade', 'dissolve'],
    filter: 'soft',
    musicId: 'gentle-piano',
    isPremium: false,
    usageCount: 28900,
  },
  {
    id: 'monthly-cute',
    name: 'かわいい成長記録',
    description: 'パステルカラーでかわいく',
    thumbnailUri: 'templates/monthly-cute-thumb.jpg',
    style: 'milestone',
    category: 'monthly',
    transitions: ['heart', 'fade', 'star'],
    filter: 'pastel',
    musicId: 'cute-ukulele',
    isPremium: false,
    usageCount: 19870,
  },

  // 季節・イベント系
  {
    id: 'spring-cherry',
    name: '春のおでかけ',
    description: '桜やお花見の思い出に',
    thumbnailUri: 'templates/spring-cherry-thumb.jpg',
    style: 'seasonal',
    category: 'seasonal',
    transitions: ['dissolve', 'fade'],
    filter: 'soft',
    musicId: 'spring-melody',
    isPremium: false,
    usageCount: 8920,
  },
  {
    id: 'summer-beach',
    name: '夏の思い出',
    description: '海やプールの楽しい思い出',
    thumbnailUri: 'templates/summer-beach-thumb.jpg',
    style: 'playful',
    category: 'seasonal',
    transitions: ['slide', 'zoom', 'bubble'],
    filter: 'bright',
    musicId: 'summer-fun',
    isPremium: false,
    usageCount: 11200,
  },
  {
    id: 'autumn-harvest',
    name: '秋の収穫祭',
    description: '運動会やハロウィンに',
    thumbnailUri: 'templates/autumn-harvest-thumb.jpg',
    style: 'playful',
    category: 'seasonal',
    transitions: ['fade', 'slide'],
    filter: 'warm',
    musicId: 'autumn-cheerful',
    isPremium: false,
    usageCount: 7650,
  },
  {
    id: 'winter-christmas',
    name: 'クリスマス',
    description: 'キラキラ輝くクリスマス',
    thumbnailUri: 'templates/winter-christmas-thumb.jpg',
    style: 'seasonal',
    category: 'seasonal',
    transitions: ['star', 'dissolve', 'fade'],
    filter: 'warm',
    musicId: 'christmas-bell',
    isPremium: false,
    usageCount: 14300,
  },

  // イベント系
  {
    id: 'event-shichigosan',
    name: '七五三',
    description: '晴れ姿を美しく記念に',
    thumbnailUri: 'templates/event-shichigosan-thumb.jpg',
    style: 'milestone',
    category: 'event',
    transitions: ['fade', 'dissolve'],
    filter: 'soft',
    musicId: 'japanese-elegant',
    isPremium: true,
    usageCount: 5420,
  },
  {
    id: 'event-entrance',
    name: '入園・入学',
    description: '新しいスタートをお祝い',
    thumbnailUri: 'templates/event-entrance-thumb.jpg',
    style: 'milestone',
    category: 'event',
    transitions: ['star', 'fade', 'slide'],
    filter: 'bright',
    musicId: 'new-start',
    isPremium: false,
    usageCount: 9870,
  },
  {
    id: 'event-undokai',
    name: '運動会',
    description: '元気いっぱいの姿を',
    thumbnailUri: 'templates/event-undokai-thumb.jpg',
    style: 'playful',
    category: 'event',
    transitions: ['zoom', 'slide', 'bubble'],
    filter: 'bright',
    musicId: 'energetic-march',
    isPremium: false,
    usageCount: 8540,
  },

  // 日常系
  {
    id: 'everyday-family',
    name: '家族の日常',
    description: 'ほっこり温かい家族の記録',
    thumbnailUri: 'templates/everyday-family-thumb.jpg',
    style: 'heartwarming',
    category: 'everyday',
    transitions: ['fade', 'dissolve'],
    filter: 'warm',
    musicId: 'family-love',
    isPremium: false,
    usageCount: 22100,
  },
  {
    id: 'everyday-play',
    name: '遊びの時間',
    description: '楽しく遊ぶ姿を生き生きと',
    thumbnailUri: 'templates/everyday-play-thumb.jpg',
    style: 'playful',
    category: 'everyday',
    transitions: ['slide', 'zoom', 'bubble'],
    filter: 'bright',
    musicId: 'playful-days',
    isPremium: false,
    usageCount: 16780,
  },

  // 1年まとめ
  {
    id: 'first-year',
    name: '初めての1年',
    description: '0歳から1歳までの成長記録',
    thumbnailUri: 'templates/first-year-thumb.jpg',
    style: 'firstYear',
    category: 'milestone',
    transitions: ['fade', 'dissolve', 'heart'],
    filter: 'soft',
    musicId: 'precious-memories',
    isPremium: true,
    usageCount: 35600,
  },
  {
    id: 'year-review',
    name: '今年のまとめ',
    description: '1年間の思い出をダイジェストで',
    thumbnailUri: 'templates/year-review-thumb.jpg',
    style: 'heartwarming',
    category: 'milestone',
    transitions: ['fade', 'slide', 'dissolve'],
    filter: 'warm',
    musicId: 'year-in-review',
    isPremium: true,
    usageCount: 28900,
  },
];

// カテゴリ別にテンプレートを取得
export function getTemplatesByCategory(category: TemplateCategory): VideoTemplate[] {
  return TEMPLATES.filter((t) => t.category === category);
}

// 人気順にテンプレートを取得
export function getPopularTemplates(limit: number = 10): VideoTemplate[] {
  return [...TEMPLATES].sort((a, b) => b.usageCount - a.usageCount).slice(0, limit);
}

// 無料テンプレートのみ取得
export function getFreeTemplates(): VideoTemplate[] {
  return TEMPLATES.filter((t) => !t.isPremium);
}

// スタイル別にテンプレートを取得
export function getTemplatesByStyle(style: VideoStyle): VideoTemplate[] {
  return TEMPLATES.filter((t) => t.style === style);
}

// テンプレートカテゴリの表示名
export const TEMPLATE_CATEGORY_NAMES: Record<TemplateCategory, string> = {
  birthday: '誕生日',
  monthly: '月齢・マンスリー',
  seasonal: '季節',
  event: 'イベント',
  everyday: '日常',
  milestone: '成長記録',
};

export default TEMPLATES;
