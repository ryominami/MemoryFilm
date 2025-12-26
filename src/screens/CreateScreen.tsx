// MemoryFilm - 動画作成画面
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';
import { useProjectStore, useChildStore } from '@/store';
import { useMediaPicker } from '@/hooks/useMediaPicker';
import { Button } from '@/components/common/Button';
import { MediaThumbnail } from '@/components/video/MediaThumbnail';
import { ChildCard } from '@/components/growth/ChildCard';
import { VideoStyle, MediaItem } from '@/types';

const VIDEO_STYLES: { style: VideoStyle; name: string; emoji: string; description: string }[] = [
  { style: 'heartwarming', name: 'ほっこり', emoji: '🥰', description: '温かみのある優しい雰囲気' },
  { style: 'playful', name: '元気いっぱい', emoji: '🎉', description: 'ポップで楽しい動画' },
  { style: 'milestone', name: '成長記録', emoji: '📈', description: '成長の軌跡を感動的に' },
  { style: 'birthday', name: '誕生日', emoji: '🎂', description: 'お祝いムード満載' },
  { style: 'everyday', name: '日常', emoji: '🏠', description: 'ありのままの日常を' },
  { style: 'seasonal', name: '季節', emoji: '🌸', description: '季節感のある素敵な動画' },
];

export function CreateScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { templateId } = (route.params as { templateId?: string }) || {};

  const { children, selectedChildId, setSelectedChild } = useChildStore();
  const { createProject, setCurrentProject } = useProjectStore();
  const {
    selectedMedia,
    isLoading,
    pickFromLibrary,
    pickFromCamera,
    removeMedia,
    clearSelection,
  } = useMediaPicker({ maxItems: 30 });

  const [selectedStyle, setSelectedStyle] = useState<VideoStyle>('heartwarming');
  const [projectName, setProjectName] = useState('');

  const selectedChild = children.find((c) => c.id === selectedChildId);

  const handleNext = useCallback(() => {
    if (selectedMedia.length < 3) {
      Alert.alert('写真・動画を選択', '3枚以上の写真または動画を選んでください');
      return;
    }

    // プロジェクト名を生成
    const name = projectName || `${new Date().toLocaleDateString('ja-JP')}の思い出`;

    // プロジェクトを作成
    const project = createProject(name, selectedStyle, selectedChildId || undefined);

    // 選択したメディアを追加
    useProjectStore.getState().addMedia(project.id, selectedMedia);

    // 編集画面へ遷移
    navigation.navigate('Edit' as never, { projectId: project.id } as never);
  }, [selectedMedia, selectedStyle, projectName, selectedChildId, createProject, navigation]);

  const renderMediaItem = ({ item, index }: { item: MediaItem; index: number }) => (
    <MediaThumbnail
      item={item}
      size="md"
      showDelete
      onDelete={() => removeMedia(item.id)}
      selectionIndex={index}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ヘッダー */}
        <View style={styles.header}>
          <Text style={styles.title}>新しい動画を作成</Text>
          <Text style={styles.subtitle}>写真・動画を選んでAIにおまかせ</Text>
        </View>

        {/* お子さま選択 */}
        {children.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>誰の動画？</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.childrenList}
            >
              {children.map((child) => (
                <ChildCard
                  key={child.id}
                  child={child}
                  size="sm"
                  isSelected={child.id === selectedChildId}
                  onPress={() => setSelectedChild(
                    child.id === selectedChildId ? null : child.id
                  )}
                />
              ))}
            </ScrollView>
          </View>
        )}

        {/* スタイル選択 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>動画のスタイル</Text>
          <View style={styles.styleGrid}>
            {VIDEO_STYLES.map((styleItem) => (
              <TouchableOpacity
                key={styleItem.style}
                style={[
                  styles.styleCard,
                  selectedStyle === styleItem.style && styles.styleCardSelected,
                ]}
                onPress={() => setSelectedStyle(styleItem.style)}
                activeOpacity={0.8}
              >
                <Text style={styles.styleEmoji}>{styleItem.emoji}</Text>
                <Text
                  style={[
                    styles.styleName,
                    selectedStyle === styleItem.style && styles.styleNameSelected,
                  ]}
                >
                  {styleItem.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* メディア選択 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              写真・動画 {selectedMedia.length > 0 && `(${selectedMedia.length}件)`}
            </Text>
            {selectedMedia.length > 0 && (
              <TouchableOpacity onPress={clearSelection}>
                <Text style={styles.clearText}>クリア</Text>
              </TouchableOpacity>
            )}
          </View>

          {selectedMedia.length > 0 ? (
            <FlatList
              data={selectedMedia}
              renderItem={renderMediaItem}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.mediaList}
            />
          ) : (
            <View style={styles.emptyMedia}>
              <Text style={styles.emptyEmoji}>📷</Text>
              <Text style={styles.emptyText}>
                まだ写真・動画が{'\n'}選択されていません
              </Text>
            </View>
          )}

          {/* メディア選択ボタン */}
          <View style={styles.mediaButtons}>
            <TouchableOpacity
              style={styles.mediaButton}
              onPress={pickFromLibrary}
              disabled={isLoading}
            >
              <Text style={styles.mediaButtonIcon}>🖼️</Text>
              <Text style={styles.mediaButtonText}>
                カメラロールから選ぶ
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.mediaButton}
              onPress={pickFromCamera}
              disabled={isLoading}
            >
              <Text style={styles.mediaButtonIcon}>📸</Text>
              <Text style={styles.mediaButtonText}>
                今すぐ撮影
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 進捗インジケーター */}
        <View style={styles.progressSection}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.min((selectedMedia.length / 10) * 100, 100)}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {selectedMedia.length < 3
              ? `あと${3 - selectedMedia.length}枚以上選んでください`
              : selectedMedia.length < 10
              ? `${selectedMedia.length}枚選択中 - もっと追加できます`
              : '十分な素材が揃いました！'}
          </Text>
        </View>

        {/* 作成ヒント */}
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>ヒント</Text>
            <Text style={styles.tipText}>
              10〜20枚の写真・動画を選ぶと{'\n'}
              バランスの良い1分動画になります
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* 固定フッター */}
      <View style={styles.footer}>
        <Button
          title={isLoading ? '読み込み中...' : 'AIで編集する'}
          onPress={handleNext}
          disabled={selectedMedia.length < 3 || isLoading}
          loading={isLoading}
          fullWidth
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background.secondary,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: Spacing.md,
    paddingBottom: 120,
  },

  header: {
    marginBottom: Spacing.lg,
  },

  title: {
    fontSize: Typography.fontSize.xxl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },

  subtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },

  section: {
    marginBottom: Spacing.lg,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },

  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },

  clearText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.error,
  },

  childrenList: {
    gap: Spacing.md,
    paddingRight: Spacing.md,
  },

  styleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },

  styleCard: {
    width: '31%',
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    ...Shadows.sm,
  },

  styleCardSelected: {
    borderColor: Colors.primary[500],
    backgroundColor: Colors.primary[50],
  },

  styleEmoji: {
    fontSize: 28,
    marginBottom: Spacing.xs,
  },

  styleName: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.secondary,
    textAlign: 'center',
  },

  styleNameSelected: {
    color: Colors.primary[600],
  },

  mediaList: {
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
  },

  emptyMedia: {
    backgroundColor: Colors.gray[100],
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.gray[300],
    borderStyle: 'dashed',
  },

  emptyEmoji: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },

  emptyText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.tertiary,
    textAlign: 'center',
    lineHeight: 22,
  },

  mediaButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.md,
  },

  mediaButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    ...Shadows.sm,
  },

  mediaButtonIcon: {
    fontSize: 20,
  },

  mediaButtonText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.primary,
  },

  progressSection: {
    marginBottom: Spacing.lg,
  },

  progressBar: {
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.xs,
  },

  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary[500],
    borderRadius: 4,
  },

  progressText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
  },

  tipCard: {
    flexDirection: 'row',
    backgroundColor: Colors.accent.mint + '30',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'flex-start',
  },

  tipIcon: {
    fontSize: 24,
    marginRight: Spacing.sm,
  },

  tipContent: {
    flex: 1,
  },

  tipTitle: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: 2,
  },

  tipText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    lineHeight: 18,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background.primary,
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    ...Shadows.lg,
  },
});

export default CreateScreen;
