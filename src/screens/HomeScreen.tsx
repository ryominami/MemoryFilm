// MemoryFilm - ホーム画面
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';
import { useProjectStore, useChildStore } from '@/store';
import { getPopularTemplates, TEMPLATE_CATEGORY_NAMES } from '@/constants/templates';
import { formatAge } from '@/constants/milestones';
import { Button } from '@/components/common/Button';
import { ChildCard } from '@/components/growth/ChildCard';
import { VideoProject, VideoTemplate } from '@/types';

export function HomeScreen() {
  const navigation = useNavigation();
  const { projects } = useProjectStore();
  const { children, selectedChildId, setSelectedChild } = useChildStore();

  const recentProjects = projects.slice(0, 5);
  const popularTemplates = getPopularTemplates(6);
  const selectedChild = children.find((c) => c.id === selectedChildId);

  const handleCreateVideo = () => {
    navigation.navigate('Create' as never);
  };

  const handleSelectTemplate = (templateId: string) => {
    navigation.navigate('Create' as never, { templateId } as never);
  };

  const handleOpenProject = (projectId: string) => {
    navigation.navigate('Edit' as never, { projectId } as never);
  };

  const renderRecentProject = ({ item }: { item: VideoProject }) => (
    <TouchableOpacity
      style={styles.projectCard}
      onPress={() => handleOpenProject(item.id)}
      activeOpacity={0.8}
    >
      {item.thumbnailUri ? (
        <Image source={{ uri: item.thumbnailUri }} style={styles.projectThumbnail} />
      ) : (
        <View style={styles.projectPlaceholder}>
          <Text style={styles.projectPlaceholderIcon}>🎬</Text>
        </View>
      )}
      <View style={styles.projectInfo}>
        <Text style={styles.projectName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.projectDate}>
          {new Date(item.updatedAt).toLocaleDateString('ja-JP')}
        </Text>
        <View style={[styles.statusBadge, styles[`status_${item.status}`]]}>
          <Text style={styles.statusText}>
            {item.status === 'draft' ? '下書き' : item.status === 'completed' ? '完成' : '処理中'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderTemplate = ({ item }: { item: VideoTemplate }) => (
    <TouchableOpacity
      style={styles.templateCard}
      onPress={() => handleSelectTemplate(item.id)}
      activeOpacity={0.8}
    >
      <View style={styles.templateThumbnail}>
        <Text style={styles.templateEmoji}>
          {item.category === 'birthday' ? '🎂' :
           item.category === 'monthly' ? '📅' :
           item.category === 'seasonal' ? '🌸' :
           item.category === 'event' ? '🎉' :
           item.category === 'everyday' ? '🏠' : '⭐'}
        </Text>
      </View>
      <Text style={styles.templateName} numberOfLines={1}>{item.name}</Text>
      {item.isPremium && (
        <View style={styles.premiumBadge}>
          <Text style={styles.premiumText}>PRO</Text>
        </View>
      )}
    </TouchableOpacity>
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
          <View>
            <Text style={styles.greeting}>こんにちは！</Text>
            <Text style={styles.subtitle}>今日も素敵な思い出を残しましょう</Text>
          </View>
          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => navigation.navigate('Settings' as never)}
          >
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* お子さま選択 */}
        {children.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>お子さま</Text>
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
                  onPress={() => setSelectedChild(child.id)}
                />
              ))}
              <TouchableOpacity
                style={styles.addChildButton}
                onPress={() => navigation.navigate('AddChild' as never)}
              >
                <Text style={styles.addChildIcon}>+</Text>
                <Text style={styles.addChildText}>追加</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}

        {/* メインCTA */}
        <LinearGradient
          colors={[Colors.primary[400], Colors.primary[600]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.ctaCard}
        >
          <View style={styles.ctaContent}>
            <Text style={styles.ctaTitle}>1分動画を作成</Text>
            <Text style={styles.ctaSubtitle}>
              AIが自動で素敵な動画を{'\n'}編集してくれます
            </Text>
            <Button
              title="写真・動画を選ぶ"
              onPress={handleCreateVideo}
              variant="ghost"
              style={styles.ctaButton}
              textStyle={styles.ctaButtonText}
            />
          </View>
          <Text style={styles.ctaEmoji}>✨📱</Text>
        </LinearGradient>

        {/* 人気のテンプレート */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>人気のテンプレート</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Templates' as never)}>
              <Text style={styles.seeAllText}>すべて見る</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={popularTemplates}
            renderItem={renderTemplate}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.templatesList}
          />
        </View>

        {/* 最近のプロジェクト */}
        {recentProjects.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>最近の動画</Text>
              <TouchableOpacity onPress={() => navigation.navigate('GalleryTab' as never)}>
                <Text style={styles.seeAllText}>すべて見る</Text>
              </TouchableOpacity>
            </View>
            <FlatList
              data={recentProjects}
              renderItem={renderRecentProject}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.projectsList}
            />
          </View>
        )}

        {/* 新規ユーザー向けガイド */}
        {children.length === 0 && (
          <View style={styles.onboardingCard}>
            <Text style={styles.onboardingEmoji}>👶</Text>
            <Text style={styles.onboardingTitle}>お子さまを登録しましょう</Text>
            <Text style={styles.onboardingText}>
              お子さまの情報を登録すると、成長記録や{'\n'}
              マイルストーンを記録できます
            </Text>
            <Button
              title="お子さまを追加"
              onPress={() => navigation.navigate('AddChild' as never)}
              variant="outline"
              size="sm"
            />
          </View>
        )}

        {/* 今日のヒント */}
        <View style={styles.tipCard}>
          <Text style={styles.tipIcon}>💡</Text>
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>今日のヒント</Text>
            <Text style={styles.tipText}>
              笑顔の写真を最初と最後に配置すると、より感動的な動画になりますよ！
            </Text>
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: Spacing.xxl,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },

  greeting: {
    fontSize: Typography.fontSize.xxl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },

  subtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
  },

  settingsButton: {
    padding: Spacing.sm,
  },

  settingsIcon: {
    fontSize: 24,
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
  },

  seeAllText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.primary[500],
    fontFamily: Typography.fontFamily.medium,
  },

  childrenList: {
    gap: Spacing.md,
    paddingRight: Spacing.md,
  },

  addChildButton: {
    width: 100,
    backgroundColor: Colors.gray[100],
    borderRadius: BorderRadius.xl,
    borderWidth: 2,
    borderColor: Colors.gray[300],
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
  },

  addChildIcon: {
    fontSize: 24,
    color: Colors.gray[400],
  },

  addChildText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.gray[500],
    marginTop: Spacing.xs,
  },

  ctaCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.lg,
  },

  ctaContent: {
    flex: 1,
  },

  ctaTitle: {
    fontSize: Typography.fontSize.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.inverse,
    marginBottom: Spacing.xs,
  },

  ctaSubtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.inverse,
    opacity: 0.9,
    marginBottom: Spacing.md,
    lineHeight: 22,
  },

  ctaButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignSelf: 'flex-start',
  },

  ctaButtonText: {
    color: Colors.text.inverse,
  },

  ctaEmoji: {
    fontSize: 48,
    marginLeft: Spacing.md,
  },

  templatesList: {
    gap: Spacing.md,
    paddingRight: Spacing.md,
  },

  templateCard: {
    width: 100,
    alignItems: 'center',
  },

  templateThumbnail: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
    ...Shadows.sm,
  },

  templateEmoji: {
    fontSize: 32,
  },

  templateName: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.primary,
    textAlign: 'center',
  },

  premiumBadge: {
    position: 'absolute',
    top: 4,
    right: 10,
    backgroundColor: Colors.accent.orange,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },

  premiumText: {
    fontSize: 8,
    color: Colors.text.inverse,
    fontFamily: Typography.fontFamily.bold,
  },

  projectsList: {
    gap: Spacing.md,
    paddingRight: Spacing.md,
  },

  projectCard: {
    width: 160,
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.md,
  },

  projectThumbnail: {
    width: '100%',
    height: 90,
  },

  projectPlaceholder: {
    width: '100%',
    height: 90,
    backgroundColor: Colors.gray[200],
    alignItems: 'center',
    justifyContent: 'center',
  },

  projectPlaceholderIcon: {
    fontSize: 32,
  },

  projectInfo: {
    padding: Spacing.sm,
  },

  projectName: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.primary,
  },

  projectDate: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
    marginTop: 2,
  },

  statusBadge: {
    alignSelf: 'flex-start',
    marginTop: Spacing.xs,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },

  status_draft: {
    backgroundColor: Colors.gray[200],
  },

  status_completed: {
    backgroundColor: Colors.success + '20',
  },

  status_processing: {
    backgroundColor: Colors.warning + '20',
  },

  statusText: {
    fontSize: 10,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.secondary,
  },

  onboardingCard: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
    ...Shadows.md,
  },

  onboardingEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },

  onboardingTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },

  onboardingText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.md,
    lineHeight: 20,
  },

  tipCard: {
    flexDirection: 'row',
    backgroundColor: Colors.accent.peach + '40',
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
});

export default HomeScreen;
