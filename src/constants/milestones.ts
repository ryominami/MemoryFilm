// MemoryFilm - マイルストーン定義
import { MilestoneType } from '@/types';

export interface MilestoneInfo {
  type: MilestoneType;
  name: string;
  description: string;
  icon: string;
  ageRange?: { min: number; max: number }; // 月齢（目安）
  suggestedTags: string[];
}

export const MILESTONES: Record<MilestoneType, MilestoneInfo> = {
  first_smile: {
    type: 'first_smile',
    name: '初めての笑顔',
    description: '社会的微笑、パパママを見て笑った瞬間',
    icon: '😊',
    ageRange: { min: 1, max: 3 },
    suggestedTags: ['笑顔', 'うれしい', '成長'],
  },
  first_tooth: {
    type: 'first_tooth',
    name: '初めての歯',
    description: '乳歯が生え始めた日',
    icon: '🦷',
    ageRange: { min: 4, max: 10 },
    suggestedTags: ['歯', '成長', 'かわいい'],
  },
  first_crawl: {
    type: 'first_crawl',
    name: 'ハイハイ',
    description: '自分で移動できるようになった日',
    icon: '👶',
    ageRange: { min: 6, max: 10 },
    suggestedTags: ['ハイハイ', '動き出した', '成長'],
  },
  first_stand: {
    type: 'first_stand',
    name: 'つかまり立ち',
    description: '初めて立ち上がれた日',
    icon: '🧍',
    ageRange: { min: 8, max: 12 },
    suggestedTags: ['つかまり立ち', '立った', '成長'],
  },
  first_step: {
    type: 'first_step',
    name: '初めての一歩',
    description: '一人で歩き始めた記念日',
    icon: '👣',
    ageRange: { min: 10, max: 16 },
    suggestedTags: ['あんよ', '歩いた', '成長', '感動'],
  },
  first_word: {
    type: 'first_word',
    name: '初めての言葉',
    description: '初めて意味のある言葉を話した日',
    icon: '💬',
    ageRange: { min: 10, max: 18 },
    suggestedTags: ['言葉', 'おしゃべり', '成長'],
  },
  first_birthday: {
    type: 'first_birthday',
    name: '1歳の誕生日',
    description: '生まれて初めてのお誕生日',
    icon: '🎂',
    ageRange: { min: 12, max: 12 },
    suggestedTags: ['誕生日', '1歳', 'お祝い', 'ケーキ'],
  },
  first_daycare: {
    type: 'first_daycare',
    name: '保育園/幼稚園デビュー',
    description: '初めての集団生活スタート',
    icon: '🎒',
    ageRange: { min: 6, max: 48 },
    suggestedTags: ['入園', '保育園', '幼稚園', 'デビュー'],
  },
  custom: {
    type: 'custom',
    name: 'カスタム',
    description: 'オリジナルのマイルストーン',
    icon: '⭐',
    suggestedTags: [],
  },
};

// 月齢別のおすすめマイルストーン
export function getSuggestedMilestones(ageInMonths: number): MilestoneInfo[] {
  return Object.values(MILESTONES).filter((milestone) => {
    if (!milestone.ageRange) return false;
    return ageInMonths >= milestone.ageRange.min && ageInMonths <= milestone.ageRange.max;
  });
}

// 子供の月齢を計算
export function calculateAgeInMonths(birthDate: Date): number {
  const now = new Date();
  const years = now.getFullYear() - birthDate.getFullYear();
  const months = now.getMonth() - birthDate.getMonth();
  return years * 12 + months;
}

// 月齢を表示用にフォーマット
export function formatAge(birthDate: Date): string {
  const months = calculateAgeInMonths(birthDate);

  if (months < 1) {
    const days = Math.floor((Date.now() - birthDate.getTime()) / (1000 * 60 * 60 * 24));
    return `${days}日`;
  }

  if (months < 12) {
    return `${months}ヶ月`;
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (remainingMonths === 0) {
    return `${years}歳`;
  }

  return `${years}歳${remainingMonths}ヶ月`;
}

export default MILESTONES;
