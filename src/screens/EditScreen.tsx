// MemoryFilm - 編集画面
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';
import { useProjectStore } from '@/store';
import { executeAIEdit } from '@/services/aiEditor';
import { Button } from '@/components/common/Button';
import { MediaThumbnail } from '@/components/video/MediaThumbnail';
import { TransitionType, FilterType, VideoStyle } from '@/types';

const TRANSITIONS: { type: TransitionType; name: string; icon: string }[] = [
  { type: 'fade', name: 'フェード', icon: '🌅' },
  { type: 'slide', name: 'スライド', icon: '➡️' },
  { type: 'zoom', name: 'ズーム', icon: '🔍' },
  { type: 'dissolve', name: 'ディゾルブ', icon: '✨' },
  { type: 'heart', name: 'ハート', icon: '❤️' },
  { type: 'bubble', name: 'バブル', icon: '🫧' },
];

const FILTERS: { type: FilterType; name: string; preview: string }[] = [
  { type: 'none', name: 'なし', preview: '🔲' },
  { type: 'warm', name: '温かみ', preview: '🧡' },
  { type: 'soft', name: 'ソフト', preview: '☁️' },
  { type: 'vintage', name: 'レトロ', preview: '📷' },
  { type: 'bright', name: '明るく', preview: '☀️' },
  { type: 'pastel', name: 'パステル', preview: '🎨' },
];

export function EditScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { projectId } = route.params as { projectId: string };

  const {
    projects,
    currentProject,
    setCurrentProject,
    updateProject,
    aiAnalysis,
    setAIAnalysis,
    isProcessing,
    processingProgress,
    setProcessing,
  } = useProjectStore();

  const [selectedTransition, setSelectedTransition] = useState<TransitionType>('fade');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('warm');
  const [aiMode, setAiMode] = useState(true);

  // プロジェクトを読み込み
  useEffect(() => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      setCurrentProject(project);
    }
  }, [projectId, projects, setCurrentProject]);

  // AI編集を実行
  const handleAIEdit = useCallback(async () => {
    if (!currentProject) return;

    try {
      const { analysis, timeline } = await executeAIEdit(
        currentProject.media,
        {
          style: currentProject.style,
          autoMusic: true,
          autoTransitions: true,
          autoFilters: true,
          autoTextOverlay: true,
          targetDuration: 60,
        },
        (progress) => setProcessing(true, progress)
      );

      setAIAnalysis(analysis);
      useProjectStore.getState().updateTimeline(currentProject.id, timeline);
      setProcessing(false, 100);
    } catch (error) {
      console.error('AI edit error:', error);
      setProcessing(false);
    }
  }, [currentProject, setAIAnalysis, setProcessing]);

  // 初回AI編集
  useEffect(() => {
    if (currentProject && !aiAnalysis && currentProject.timeline.length === 0) {
      handleAIEdit();
    }
  }, [currentProject, aiAnalysis, handleAIEdit]);

  const handlePreview = () => {
    navigation.navigate('Preview' as never, { projectId } as never);
  };

  if (!currentProject) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary[500]} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* AI処理中オーバーレイ */}
      {isProcessing && (
        <View style={styles.processingOverlay}>
          <View style={styles.processingCard}>
            <Text style={styles.processingEmoji}>✨</Text>
            <Text style={styles.processingTitle}>AIが編集中...</Text>
            <Text style={styles.processingText}>
              最適な編集を考えています
            </Text>
            <View style={styles.processingBar}>
              <View
                style={[styles.processingFill, { width: `${processingProgress}%` }]}
              />
            </View>
            <Text style={styles.processingPercent}>{processingProgress}%</Text>
          </View>
        </View>
      )}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* プレビューエリア */}
        <View style={styles.previewArea}>
          <View style={styles.previewPlaceholder}>
            <Text style={styles.previewEmoji}>🎬</Text>
            <Text style={styles.previewText}>
              {currentProject.media.length}枚の素材
            </Text>
          </View>
          <View style={styles.durationBadge}>
            <Text style={styles.durationText}>1:00</Text>
          </View>
        </View>

        {/* タイムライン */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>タイムライン</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.timeline}
          >
            {currentProject.media.map((item, index) => (
              <View key={item.id} style={styles.timelineItem}>
                <MediaThumbnail item={item} size="sm" />
                {index < currentProject.media.length - 1 && (
                  <View style={styles.transitionIndicator}>
                    <Text style={styles.transitionIcon}>
                      {TRANSITIONS.find((t) => t.type === selectedTransition)?.icon || '➡️'}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* AI/手動 切り替え */}
        <View style={styles.modeToggle}>
          <TouchableOpacity
            style={[styles.modeButton, aiMode && styles.modeButtonActive]}
            onPress={() => setAiMode(true)}
          >
            <Text style={[styles.modeText, aiMode && styles.modeTextActive]}>
              ✨ AIにおまかせ
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeButton, !aiMode && styles.modeButtonActive]}
            onPress={() => setAiMode(false)}
          >
            <Text style={[styles.modeText, !aiMode && styles.modeTextActive]}>
              🎨 手動で調整
            </Text>
          </TouchableOpacity>
        </View>

        {/* 手動調整パネル */}
        {!aiMode && (
          <>
            {/* トランジション */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>トランジション</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.optionsList}
              >
                {TRANSITIONS.map((trans) => (
                  <TouchableOpacity
                    key={trans.type}
                    style={[
                      styles.optionCard,
                      selectedTransition === trans.type && styles.optionCardSelected,
                    ]}
                    onPress={() => setSelectedTransition(trans.type)}
                  >
                    <Text style={styles.optionIcon}>{trans.icon}</Text>
                    <Text style={styles.optionName}>{trans.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* フィルター */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>フィルター</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.optionsList}
              >
                {FILTERS.map((filter) => (
                  <TouchableOpacity
                    key={filter.type}
                    style={[
                      styles.optionCard,
                      selectedFilter === filter.type && styles.optionCardSelected,
                    ]}
                    onPress={() => setSelectedFilter(filter.type)}
                  >
                    <Text style={styles.optionIcon}>{filter.preview}</Text>
                    <Text style={styles.optionName}>{filter.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </>
        )}

        {/* AI推奨情報 */}
        {aiMode && aiAnalysis && (
          <View style={styles.aiInfoCard}>
            <Text style={styles.aiInfoTitle}>🤖 AIの編集内容</Text>
            <View style={styles.aiInfoList}>
              <Text style={styles.aiInfoItem}>
                ✅ 笑顔の写真を最初と最後に配置
              </Text>
              <Text style={styles.aiInfoItem}>
                ✅ 時系列順に並べ替え
              </Text>
              <Text style={styles.aiInfoItem}>
                ✅ スタイルに合った音楽を選択
              </Text>
              <Text style={styles.aiInfoItem}>
                ✅ 自動でトランジションを追加
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* フッター */}
      <View style={styles.footer}>
        <Button
          title="再編集"
          onPress={handleAIEdit}
          variant="outline"
          style={styles.footerButton}
        />
        <Button
          title="プレビュー"
          onPress={handlePreview}
          style={styles.footerButton}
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

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: Spacing.md,
    paddingBottom: 100,
  },

  processingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },

  processingCard: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    width: '80%',
  },

  processingEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },

  processingTitle: {
    fontSize: Typography.fontSize.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },

  processingText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginBottom: Spacing.lg,
  },

  processingBar: {
    width: '100%',
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
  },

  processingFill: {
    height: '100%',
    backgroundColor: Colors.primary[500],
  },

  processingPercent: {
    fontSize: Typography.fontSize.sm,
    color: Colors.primary[500],
    marginTop: Spacing.sm,
    fontFamily: Typography.fontFamily.bold,
  },

  previewArea: {
    aspectRatio: 9 / 16,
    maxHeight: 300,
    backgroundColor: Colors.gray[900],
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    overflow: 'hidden',
  },

  previewPlaceholder: {
    alignItems: 'center',
  },

  previewEmoji: {
    fontSize: 48,
    marginBottom: Spacing.sm,
  },

  previewText: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.inverse,
    opacity: 0.7,
  },

  durationBadge: {
    position: 'absolute',
    bottom: Spacing.md,
    right: Spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },

  durationText: {
    color: Colors.text.inverse,
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
  },

  section: {
    marginBottom: Spacing.lg,
  },

  sectionTitle: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },

  timeline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  timelineItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  transitionIndicator: {
    marginHorizontal: 2,
  },

  transitionIcon: {
    fontSize: 12,
  },

  modeToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.gray[100],
    borderRadius: BorderRadius.lg,
    padding: 4,
    marginBottom: Spacing.lg,
  },

  modeButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: BorderRadius.md,
  },

  modeButtonActive: {
    backgroundColor: Colors.background.primary,
    ...Shadows.sm,
  },

  modeText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    fontFamily: Typography.fontFamily.medium,
  },

  modeTextActive: {
    color: Colors.primary[500],
  },

  optionsList: {
    gap: Spacing.sm,
  },

  optionCard: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    minWidth: 70,
    borderWidth: 2,
    borderColor: 'transparent',
    ...Shadows.sm,
  },

  optionCardSelected: {
    borderColor: Colors.primary[500],
    backgroundColor: Colors.primary[50],
  },

  optionIcon: {
    fontSize: 24,
    marginBottom: 4,
  },

  optionName: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
  },

  aiInfoCard: {
    backgroundColor: Colors.accent.lavender + '30',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },

  aiInfoTitle: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },

  aiInfoList: {
    gap: Spacing.xs,
  },

  aiInfoItem: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: Spacing.md,
    backgroundColor: Colors.background.primary,
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },

  footerButton: {
    flex: 1,
  },
});

export default EditScreen;
