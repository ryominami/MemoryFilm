// MemoryFilm - テーマ定義
// 子育て世帯向けの温かみのあるデザイン

export const Colors = {
  // プライマリカラー（温かみのあるピンク系）
  primary: {
    50: '#FFF5F5',
    100: '#FFE5E5',
    200: '#FFCCCC',
    300: '#FFB3B3',
    400: '#FF8080',
    500: '#FF6B6B', // メインカラー
    600: '#FF5252',
    700: '#FF3838',
    800: '#E62E2E',
    900: '#CC2929',
  },

  // セカンダリカラー（優しいブルー系）
  secondary: {
    50: '#F0F9FF',
    100: '#E0F2FE',
    200: '#BAE6FD',
    300: '#7DD3FC',
    400: '#38BDF8',
    500: '#0EA5E9', // メインカラー
    600: '#0284C7',
    700: '#0369A1',
    800: '#075985',
    900: '#0C4A6E',
  },

  // アクセントカラー（イエロー/オレンジ）
  accent: {
    yellow: '#FFD93D',
    orange: '#FF9F43',
    mint: '#7FD8BE',
    lavender: '#C7B8EA',
    peach: '#FFCAB1',
  },

  // 性別カラー（オプショナル使用）
  gender: {
    boy: '#A8D8EA',
    girl: '#FFAAA5',
    neutral: '#D4E2D4',
  },

  // グレースケール
  gray: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE',
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },

  // セマンティックカラー
  success: '#4CAF50',
  warning: '#FFC107',
  error: '#F44336',
  info: '#2196F3',

  // 背景色
  background: {
    primary: '#FFFFFF',
    secondary: '#FFF5F5',
    tertiary: '#F8F9FA',
  },

  // テキストカラー
  text: {
    primary: '#2D3436',
    secondary: '#636E72',
    tertiary: '#B2BEC3',
    inverse: '#FFFFFF',
  },
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
} as const;

export const Typography = {
  // フォントファミリー
  fontFamily: {
    regular: 'NotoSansJP-Regular',
    medium: 'NotoSansJP-Medium',
    bold: 'NotoSansJP-Bold',
    handwritten: 'YuseiMagic-Regular', // 手書き風
  },

  // フォントサイズ
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    xxl: 24,
    xxxl: 32,
    display: 40,
  },

  // 行間
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
} as const;

// ダークモード用カラー
export const DarkColors = {
  ...Colors,
  background: {
    primary: '#1A1A2E',
    secondary: '#16213E',
    tertiary: '#0F3460',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B2BEC3',
    tertiary: '#636E72',
    inverse: '#2D3436',
  },
} as const;

// 動画スタイル別カラー
export const StyleColors = {
  heartwarming: Colors.primary[500],
  playful: Colors.accent.yellow,
  milestone: Colors.secondary[500],
  seasonal: Colors.accent.mint,
  birthday: Colors.accent.orange,
  firstYear: Colors.accent.lavender,
  everyday: Colors.accent.peach,
} as const;

export default {
  Colors,
  Spacing,
  BorderRadius,
  Typography,
  Shadows,
  DarkColors,
  StyleColors,
};
