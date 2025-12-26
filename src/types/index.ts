// MemoryFilm - 型定義

// =====================================
// メディア関連
// =====================================
export type MediaType = 'photo' | 'video';

export interface MediaItem {
  id: string;
  uri: string;
  type: MediaType;
  duration?: number; // 動画の場合（秒）
  width: number;
  height: number;
  createdAt: Date;
  thumbnailUri?: string;
  childId?: string; // 関連する子供のID
}

export interface MediaSelection {
  items: MediaItem[];
  maxItems: number;
  totalDuration: number; // 選択した動画の合計時間
}

// =====================================
// AI編集関連
// =====================================
export type VideoStyle =
  | 'heartwarming'    // ほっこり系
  | 'playful'         // 元気いっぱい
  | 'milestone'       // 成長記録
  | 'seasonal'        // 季節イベント
  | 'birthday'        // 誕生日
  | 'firstYear'       // 1年間まとめ
  | 'everyday';       // 日常の一コマ

export interface AIEditConfig {
  style: VideoStyle;
  autoMusic: boolean;
  autoTransitions: boolean;
  autoFilters: boolean;
  autoTextOverlay: boolean;
  targetDuration: 60; // 1分固定
}

export interface AIAnalysisResult {
  faces: FaceDetection[];
  scenes: SceneAnalysis[];
  emotions: EmotionAnalysis[];
  suggestedOrder: string[]; // メディアIDの順序
  suggestedStyle: VideoStyle;
  suggestedMusic: MusicTrack;
}

export interface FaceDetection {
  mediaId: string;
  childId?: string;
  boundingBox: { x: number; y: number; width: number; height: number };
  confidence: number;
  isSmiling: boolean;
}

export interface SceneAnalysis {
  mediaId: string;
  category: 'indoor' | 'outdoor' | 'event' | 'activity';
  tags: string[];
  quality: number; // 0-1
}

export interface EmotionAnalysis {
  mediaId: string;
  dominant: 'happy' | 'calm' | 'excited' | 'tender';
  score: number;
}

// =====================================
// 動画編集関連
// =====================================
export interface VideoProject {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  media: MediaItem[];
  timeline: TimelineItem[];
  music?: MusicTrack;
  style: VideoStyle;
  childId?: string;
  status: 'draft' | 'processing' | 'completed' | 'error';
  outputUri?: string;
  thumbnailUri?: string;
}

export interface TimelineItem {
  id: string;
  mediaId: string;
  startTime: number; // 秒
  duration: number; // 秒
  transition: TransitionType;
  filter?: FilterType;
  textOverlay?: TextOverlay;
  zoom?: ZoomConfig;
}

export type TransitionType =
  | 'none'
  | 'fade'
  | 'slide'
  | 'zoom'
  | 'dissolve'
  | 'heart'      // ハート形ワイプ
  | 'star'       // 星形ワイプ
  | 'bubble';    // バブル

export type FilterType =
  | 'none'
  | 'warm'       // 温かみ
  | 'soft'       // ソフト
  | 'vintage'    // ノスタルジック
  | 'bright'     // 明るく
  | 'pastel';    // パステル

export interface TextOverlay {
  text: string;
  position: 'top' | 'center' | 'bottom';
  style: 'simple' | 'handwritten' | 'cute' | 'elegant';
  startTime: number;
  duration: number;
}

export interface ZoomConfig {
  type: 'in' | 'out' | 'pan';
  intensity: number; // 0-1
}

// =====================================
// 音楽関連
// =====================================
export interface MusicTrack {
  id: string;
  name: string;
  artist?: string;
  duration: number;
  category: MusicCategory;
  uri: string;
  previewUri?: string;
  isPremium: boolean;
}

export type MusicCategory =
  | 'happy'
  | 'calm'
  | 'playful'
  | 'emotional'
  | 'seasonal'
  | 'birthday';

// =====================================
// 子供プロフィール（成長記録）
// =====================================
export interface Child {
  id: string;
  name: string;
  nickname?: string;
  birthDate: Date;
  gender?: 'boy' | 'girl' | 'other';
  avatarUri?: string;
  createdAt: Date;
}

export interface GrowthRecord {
  id: string;
  childId: string;
  date: Date;
  height?: number; // cm
  weight?: number; // kg
  note?: string;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  childId: string;
  type: MilestoneType;
  date: Date;
  note?: string;
  mediaIds: string[];
}

export type MilestoneType =
  | 'first_smile'       // 初めての笑顔
  | 'first_tooth'       // 初めての歯
  | 'first_crawl'       // ハイハイ
  | 'first_stand'       // つかまり立ち
  | 'first_step'        // 初めての一歩
  | 'first_word'        // 初めての言葉
  | 'first_birthday'    // 1歳の誕生日
  | 'first_daycare'     // 保育園/幼稚園デビュー
  | 'custom';           // カスタム

// =====================================
// 家族共有
// =====================================
export interface FamilyMember {
  id: string;
  name: string;
  relationship: FamilyRelationship;
  email?: string;
  avatarUri?: string;
  inviteStatus: 'pending' | 'accepted' | 'declined';
  permissions: FamilyPermissions;
}

export type FamilyRelationship =
  | 'parent'
  | 'grandparent'
  | 'aunt_uncle'
  | 'sibling'
  | 'other';

export interface FamilyPermissions {
  canView: boolean;
  canDownload: boolean;
  canComment: boolean;
  canAddMedia: boolean;
}

export interface SharedVideo {
  videoId: string;
  sharedWith: string[]; // FamilyMember IDs
  sharedAt: Date;
  expiresAt?: Date;
  shareLink?: string;
  viewCount: number;
  comments: VideoComment[];
}

export interface VideoComment {
  id: string;
  memberId: string;
  text: string;
  emoji?: string;
  createdAt: Date;
}

// =====================================
// カレンダー/思い出
// =====================================
export interface MemoryDay {
  date: Date;
  mediaCount: number;
  videoCount: number;
  hasProject: boolean;
  projectIds: string[];
  thumbnailUri?: string;
  childIds: string[];
}

export interface MemoryMonth {
  year: number;
  month: number;
  days: MemoryDay[];
  totalMedia: number;
  highlight?: MediaItem; // その月のベストショット
}

// =====================================
// テンプレート
// =====================================
export interface VideoTemplate {
  id: string;
  name: string;
  description: string;
  thumbnailUri: string;
  previewUri?: string;
  style: VideoStyle;
  category: TemplateCategory;
  transitions: TransitionType[];
  filter: FilterType;
  musicId?: string;
  isPremium: boolean;
  usageCount: number;
}

export type TemplateCategory =
  | 'birthday'
  | 'monthly'
  | 'seasonal'
  | 'event'
  | 'everyday'
  | 'milestone';

// =====================================
// アプリ設定
// =====================================
export interface AppSettings {
  defaultVideoStyle: VideoStyle;
  autoSaveProjects: boolean;
  highQualityExport: boolean;
  showWatermark: boolean;
  notificationsEnabled: boolean;
  reminderTime?: string; // "HH:mm"
  weeklyReminderDay?: number; // 0-6
  language: 'ja' | 'en';
  theme: 'light' | 'dark' | 'auto';
}

// =====================================
// ナビゲーション
// =====================================
export type RootStackParamList = {
  Home: undefined;
  Create: { templateId?: string; childId?: string };
  SelectMedia: { projectId: string };
  Edit: { projectId: string };
  Preview: { projectId: string };
  Export: { projectId: string };
  Gallery: undefined;
  Calendar: { year?: number; month?: number };
  Children: undefined;
  ChildProfile: { childId: string };
  AddChild: undefined;
  Family: undefined;
  InviteMember: undefined;
  Settings: undefined;
  Templates: { category?: TemplateCategory };
};
