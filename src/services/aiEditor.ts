// MemoryFilm - AI自動編集サービス
import { v4 as uuidv4 } from 'uuid';
import {
  MediaItem,
  AIEditConfig,
  AIAnalysisResult,
  FaceDetection,
  SceneAnalysis,
  EmotionAnalysis,
  TimelineItem,
  TransitionType,
  FilterType,
  VideoStyle,
  MusicTrack,
} from '@/types';

// スタイル別の設定
const STYLE_CONFIGS: Record<VideoStyle, {
  transitions: TransitionType[];
  filter: FilterType;
  musicCategory: string;
  paceMultiplier: number;
}> = {
  heartwarming: {
    transitions: ['fade', 'dissolve'],
    filter: 'warm',
    musicCategory: 'calm',
    paceMultiplier: 1.2, // ゆっくりめ
  },
  playful: {
    transitions: ['slide', 'zoom', 'bubble'],
    filter: 'bright',
    musicCategory: 'playful',
    paceMultiplier: 0.8, // テンポよく
  },
  milestone: {
    transitions: ['fade', 'dissolve', 'heart'],
    filter: 'soft',
    musicCategory: 'emotional',
    paceMultiplier: 1.0,
  },
  seasonal: {
    transitions: ['dissolve', 'fade'],
    filter: 'soft',
    musicCategory: 'seasonal',
    paceMultiplier: 1.0,
  },
  birthday: {
    transitions: ['heart', 'star', 'bubble'],
    filter: 'bright',
    musicCategory: 'birthday',
    paceMultiplier: 0.9,
  },
  firstYear: {
    transitions: ['fade', 'dissolve', 'heart'],
    filter: 'warm',
    musicCategory: 'emotional',
    paceMultiplier: 1.1,
  },
  everyday: {
    transitions: ['fade', 'slide'],
    filter: 'warm',
    musicCategory: 'calm',
    paceMultiplier: 1.0,
  },
};

/**
 * メディアをAI解析する
 */
export async function analyzeMedia(media: MediaItem[]): Promise<AIAnalysisResult> {
  // 実際にはMLモデルを使用して解析
  // ここではシミュレーション

  const faces: FaceDetection[] = [];
  const scenes: SceneAnalysis[] = [];
  const emotions: EmotionAnalysis[] = [];

  for (const item of media) {
    // 顔検出（シミュレーション）
    faces.push({
      mediaId: item.id,
      boundingBox: { x: 0.3, y: 0.2, width: 0.4, height: 0.5 },
      confidence: 0.95,
      isSmiling: Math.random() > 0.3,
    });

    // シーン分析
    const categories: SceneAnalysis['category'][] = ['indoor', 'outdoor', 'event', 'activity'];
    scenes.push({
      mediaId: item.id,
      category: categories[Math.floor(Math.random() * categories.length)],
      tags: ['赤ちゃん', '笑顔', '遊び'],
      quality: 0.7 + Math.random() * 0.3,
    });

    // 感情分析
    const emotionTypes: EmotionAnalysis['dominant'][] = ['happy', 'calm', 'excited', 'tender'];
    emotions.push({
      mediaId: item.id,
      dominant: emotionTypes[Math.floor(Math.random() * emotionTypes.length)],
      score: 0.6 + Math.random() * 0.4,
    });
  }

  // メディアを最適な順序に並び替え
  const suggestedOrder = optimizeMediaOrder(media, faces, emotions);

  // 最適なスタイルを推定
  const suggestedStyle = detectOptimalStyle(scenes, emotions);

  // 音楽を推薦
  const suggestedMusic = await recommendMusic(suggestedStyle);

  return {
    faces,
    scenes,
    emotions,
    suggestedOrder,
    suggestedStyle,
    suggestedMusic,
  };
}

/**
 * メディアの順序を最適化
 */
function optimizeMediaOrder(
  media: MediaItem[],
  faces: FaceDetection[],
  emotions: EmotionAnalysis[]
): string[] {
  // 日付順をベースに、感情の流れを考慮して並び替え
  const sorted = [...media].sort((a, b) => {
    // まず日付順
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return dateA - dateB;
  });

  // 笑顔の写真を優先的に配置
  const withSmiles = sorted.filter((m) => {
    const face = faces.find((f) => f.mediaId === m.id);
    return face?.isSmiling;
  });

  const withoutSmiles = sorted.filter((m) => {
    const face = faces.find((f) => f.mediaId === m.id);
    return !face?.isSmiling;
  });

  // 最初と最後に笑顔を配置
  if (withSmiles.length >= 2) {
    const first = withSmiles.shift()!;
    const last = withSmiles.pop()!;
    return [first.id, ...withoutSmiles.map((m) => m.id), ...withSmiles.map((m) => m.id), last.id];
  }

  return sorted.map((m) => m.id);
}

/**
 * 最適なスタイルを検出
 */
function detectOptimalStyle(scenes: SceneAnalysis[], emotions: EmotionAnalysis[]): VideoStyle {
  // 感情分析から最適なスタイルを推定
  const emotionCounts = emotions.reduce((acc, e) => {
    acc[e.dominant] = (acc[e.dominant] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const dominant = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0]?.[0];

  // シーンカテゴリからイベントかどうか判定
  const hasEvent = scenes.some((s) => s.category === 'event');

  if (hasEvent) {
    return 'milestone';
  }

  switch (dominant) {
    case 'happy':
    case 'excited':
      return 'playful';
    case 'tender':
      return 'heartwarming';
    case 'calm':
    default:
      return 'everyday';
  }
}

/**
 * 音楽を推薦
 */
async function recommendMusic(style: VideoStyle): Promise<MusicTrack> {
  const config = STYLE_CONFIGS[style];

  // 実際にはサーバーから取得
  return {
    id: `music-${style}`,
    name: getDefaultMusicName(style),
    duration: 60,
    category: config.musicCategory as MusicTrack['category'],
    uri: `assets/music/${style}.mp3`,
    isPremium: false,
  };
}

function getDefaultMusicName(style: VideoStyle): string {
  const names: Record<VideoStyle, string> = {
    heartwarming: 'あたたかな日々',
    playful: '元気いっぱい',
    milestone: '成長の足あと',
    seasonal: '季節のうた',
    birthday: 'ハッピーバースデー',
    firstYear: 'はじめての1年',
    everyday: '日常のひととき',
  };
  return names[style];
}

/**
 * タイムラインを自動生成
 */
export function generateTimeline(
  media: MediaItem[],
  order: string[],
  config: AIEditConfig
): TimelineItem[] {
  const styleConfig = STYLE_CONFIGS[config.style];
  const totalDuration = config.targetDuration; // 60秒

  // メディア数に応じて各アイテムの長さを調整
  const mediaCount = order.length;
  const transitionDuration = 0.5; // トランジション時間
  const baseItemDuration = (totalDuration / mediaCount) * styleConfig.paceMultiplier;

  const timeline: TimelineItem[] = [];
  let currentTime = 0;

  for (let i = 0; i < order.length; i++) {
    const mediaId = order[i];
    const item = media.find((m) => m.id === mediaId);
    if (!item) continue;

    // 動画の場合は実際の長さを考慮
    let duration = baseItemDuration;
    if (item.type === 'video' && item.duration) {
      duration = Math.min(item.duration, baseItemDuration * 1.5);
    }

    // トランジションを選択
    const transitions = config.autoTransitions
      ? styleConfig.transitions
      : ['none' as TransitionType];
    const transition = transitions[i % transitions.length];

    timeline.push({
      id: uuidv4(),
      mediaId,
      startTime: currentTime,
      duration,
      transition,
      filter: config.autoFilters ? styleConfig.filter : 'none',
    });

    currentTime += duration - transitionDuration;
  }

  // 合計時間を60秒に調整
  const totalCalculated = timeline.reduce((sum, item) => sum + item.duration, 0);
  const scaleFactor = totalDuration / totalCalculated;

  let adjustedTime = 0;
  for (const item of timeline) {
    item.startTime = adjustedTime;
    item.duration *= scaleFactor;
    adjustedTime += item.duration - transitionDuration * scaleFactor;
  }

  return timeline;
}

/**
 * AI編集を実行
 */
export async function executeAIEdit(
  media: MediaItem[],
  config: AIEditConfig,
  onProgress?: (progress: number) => void
): Promise<{
  analysis: AIAnalysisResult;
  timeline: TimelineItem[];
}> {
  onProgress?.(10);

  // メディア解析
  const analysis = await analyzeMedia(media);
  onProgress?.(40);

  // タイムライン生成
  const timeline = generateTimeline(media, analysis.suggestedOrder, config);
  onProgress?.(70);

  // テキストオーバーレイを追加（オプション）
  if (config.autoTextOverlay) {
    addAutoTextOverlays(timeline, analysis);
  }
  onProgress?.(90);

  return { analysis, timeline };
}

/**
 * 自動テキストオーバーレイを追加
 */
function addAutoTextOverlays(timeline: TimelineItem[], analysis: AIAnalysisResult): void {
  // 最初と最後にテキストを追加
  if (timeline.length > 0) {
    timeline[0].textOverlay = {
      text: '大切な思い出',
      position: 'center',
      style: 'handwritten',
      startTime: 0,
      duration: 2,
    };
  }

  if (timeline.length > 1) {
    const lastItem = timeline[timeline.length - 1];
    lastItem.textOverlay = {
      text: 'ありがとう',
      position: 'center',
      style: 'handwritten',
      startTime: lastItem.duration - 2,
      duration: 2,
    };
  }
}

export default {
  analyzeMedia,
  generateTimeline,
  executeAIEdit,
};
