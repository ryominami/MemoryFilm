# MemoryFilm 📽️

子育て世帯のための思い出動画作成アプリ

## 概要

MemoryFilmは、写真や動画を組み合わせて簡単に1分間の思い出動画を作成できるアプリです。AIによる自動編集機能と子育てに特化した機能で、忙しいパパママでも素敵な動画を手軽に作成できます。

## 主な機能

### 🎬 AI自動編集
- 写真・動画を選ぶだけでAIが最適な編集を提案
- 笑顔検出で印象的なシーンを自動選択
- 時系列順に並べ替え
- スタイルに合った音楽・トランジションを自動選択

### 👶 成長記録
- お子さまプロフィール管理
- マイルストーン記録（はじめてのあんよ、はじめての言葉など）
- 月齢・年齢別の成長記録

### 👨‍👩‍👧‍👦 家族共有
- 家族メンバーとの動画共有
- 祖父母への共有リンク生成
- 権限管理（閲覧のみ/編集可能）

### 📅 思い出カレンダー
- 日付ごとの写真・動画管理
- 特別な日のハイライト
- 過去の思い出を振り返り

### 🎨 豊富なテンプレート
- お誕生日、月齢記録、季節イベント
- 初めての〇〇シリーズ
- カスタムテンプレート作成

## 技術スタック

- **フレームワーク**: React Native (Expo SDK 51)
- **言語**: TypeScript
- **状態管理**: Zustand
- **ナビゲーション**: React Navigation 6
- **動画処理**: ffmpeg-kit-react-native
- **UI**: React Native Reanimated, Gesture Handler

## プロジェクト構成

```
MemoryFilm/
├── App.tsx                 # アプリエントリーポイント
├── app.json               # Expo設定
├── package.json           # 依存関係
├── babel.config.js        # Babel設定
├── tsconfig.json          # TypeScript設定
└── src/
    ├── components/        # 再利用可能なコンポーネント
    │   ├── common/        # 共通UI（Button等）
    │   ├── video/         # 動画関連
    │   ├── growth/        # 成長記録関連
    │   └── calendar/      # カレンダー関連
    ├── screens/           # 画面コンポーネント
    │   ├── HomeScreen.tsx
    │   ├── CreateScreen.tsx
    │   ├── EditScreen.tsx
    │   ├── PreviewScreen.tsx
    │   ├── GalleryScreen.tsx
    │   ├── CalendarScreen.tsx
    │   ├── ChildrenScreen.tsx
    │   ├── SettingsScreen.tsx
    │   └── TemplatesScreen.tsx
    ├── navigation/        # ナビゲーション設定
    ├── store/             # Zustandストア
    │   ├── projectStore.ts
    │   ├── childStore.ts
    │   └── familyStore.ts
    ├── services/          # ビジネスロジック
    │   └── aiEditor.ts
    ├── hooks/             # カスタムフック
    │   └── useMediaPicker.ts
    ├── types/             # 型定義
    ├── constants/         # 定数・テーマ
    │   ├── theme.ts
    │   ├── milestones.ts
    │   └── templates.ts
    ├── utils/             # ユーティリティ
    ├── assets/            # 画像・フォント
    └── i18n/              # 多言語対応
```

## セットアップ

### 前提条件
- Node.js 18以上
- npm または yarn
- Expo CLI
- iOS: Xcode (Mac)
- Android: Android Studio

### インストール

```bash
# 依存関係のインストール
cd MemoryFilm
npm install

# iOSの場合
cd ios && pod install && cd ..

# 開発サーバー起動
npx expo start
```

### 実行

```bash
# iOS
npx expo run:ios

# Android
npx expo run:android

# Expo Go
npx expo start
```

## デザインシステム

### カラーパレット
- **プライマリ**: #FF6B6B（温かみのあるピンク）
- **男の子**: #A8D8EA（ソフトブルー）
- **女の子**: #FFAAA5（ソフトピンク）
- **アクセント**: ラベンダー、ミント、ピーチ

### 動画スタイル
- 💕 ほのぼの系
- 🎉 ポップ系
- 🏆 マイルストーン系
- 🌸 季節系
- 🎂 お誕生日系
- 👶 ファーストイヤー系
- 📷 日常系

## ライセンス

© 2024 MemoryFilm. All rights reserved.

## 今後の予定

- [ ] クラウドバックアップ機能
- [ ] SNS連携
- [ ] AR効果
- [ ] 音声メッセージ機能
- [ ] 多言語対応（英語、中国語）
- [ ] ウィジェット対応
