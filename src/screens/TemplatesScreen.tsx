// MemoryFilm - テンプレート一覧画面
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';
import { TEMPLATES, getTemplatesByCategory } from '@/constants/templates';
import { VideoTemplate } from '@/types';

const CATEGORIES = [
  { id: 'all', name: 'すべて', icon: '✨' },
  { id: 'birthday', name: 'お誕生日', icon: '🎂' },
  { id: 'monthly', name: '月齢', icon: '📅' },
  { id: 'seasonal', name: '季節', icon: '🌸' },
  { id: 'event', name: 'イベント', icon: '🎉' },
  { id: 'milestone', name: 'マイルストーン', icon: '🏆' },
];

export function TemplatesScreen() {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredTemplates =
    selectedCategory === 'all'
      ? TEMPLATES
      : getTemplatesByCategory(selectedCategory as any);

  const handleSelectTemplate = (template: VideoTemplate) => {
    navigation.navigate('Create' as never, { templateId: template.id } as never);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>テンプレート</Text>
        <Text style={styles.subtitle}>
          お気に入りのスタイルで動画を作成
        </Text>
      </View>

      {/* カテゴリフィルター */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
      >
        {CATEGORIES.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              selectedCategory === category.id && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(category.id)}
          >
            <Text style={styles.categoryIcon}>{category.icon}</Text>
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category.id && styles.categoryTextActive,
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* テンプレートグリッド */}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.templateGrid}>
          {filteredTemplates.map((template) => (
            <TouchableOpacity
              key={template.id}
              style={styles.templateCard}
              onPress={() => handleSelectTemplate(template)}
            >
              <View style={styles.templatePreview}>
                <View
                  style={[
                    styles.previewGradient,
                    { backgroundColor: template.style.primaryColor || Colors.primary[500] },
                  ]}
                />
                <Text style={styles.templateEmoji}>{template.icon}</Text>
                {template.isPremium && (
                  <View style={styles.premiumBadge}>
                    <Text style={styles.premiumText}>PRO</Text>
                  </View>
                )}
              </View>
              <View style={styles.templateInfo}>
                <Text style={styles.templateName}>{template.name}</Text>
                <Text style={styles.templateDescription} numberOfLines={2}>
                  {template.description}
                </Text>
                <View style={styles.templateMeta}>
                  <Text style={styles.templateDuration}>
                    {template.style.defaultDuration}秒
                  </Text>
                  <Text style={styles.templateDot}>•</Text>
                  <Text style={styles.templateMusic}>
                    {template.style.musicStyle}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* おすすめセクション */}
        <View style={styles.recommendSection}>
          <Text style={styles.recommendTitle}>🌟 人気のテンプレート</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.recommendList}
          >
            {TEMPLATES.slice(0, 5).map((template) => (
              <TouchableOpacity
                key={template.id}
                style={styles.recommendCard}
                onPress={() => handleSelectTemplate(template)}
              >
                <View
                  style={[
                    styles.recommendPreview,
                    { backgroundColor: template.style.primaryColor || Colors.primary[300] },
                  ]}
                >
                  <Text style={styles.recommendEmoji}>{template.icon}</Text>
                </View>
                <Text style={styles.recommendName}>{template.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* カスタムテンプレート作成 */}
        <TouchableOpacity style={styles.createCustomCard}>
          <View style={styles.createCustomIcon}>
            <Text style={styles.createCustomPlus}>+</Text>
          </View>
          <View style={styles.createCustomContent}>
            <Text style={styles.createCustomTitle}>
              オリジナルテンプレートを作成
            </Text>
            <Text style={styles.createCustomDescription}>
              自分だけのスタイルを保存して{'\n'}いつでも使えるようにしましょう
            </Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  header: { padding: Spacing.md, paddingBottom: Spacing.sm },
  title: {
    fontSize: Typography.fontSize.xxl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },
  subtitle: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  categoryList: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
    ...Shadows.sm,
  },
  categoryButtonActive: {
    backgroundColor: Colors.primary[500],
  },
  categoryIcon: { fontSize: 16 },
  categoryText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    fontFamily: Typography.fontFamily.medium,
  },
  categoryTextActive: {
    color: Colors.text.inverse,
  },
  content: { padding: Spacing.md, paddingTop: 0 },
  templateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  templateCard: {
    width: '48%',
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.md,
  },
  templatePreview: {
    aspectRatio: 16 / 9,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  previewGradient: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.8,
  },
  templateEmoji: { fontSize: 40 },
  premiumBadge: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
    backgroundColor: Colors.accent.gold,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  premiumText: {
    fontSize: Typography.fontSize.xs,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.inverse,
  },
  templateInfo: { padding: Spacing.sm },
  templateName: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },
  templateDescription: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
    marginTop: 2,
    lineHeight: 16,
  },
  templateMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  templateDuration: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
  },
  templateDot: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
    marginHorizontal: 4,
  },
  templateMusic: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
  },
  recommendSection: { marginTop: Spacing.xl },
  recommendTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  recommendList: { gap: Spacing.sm },
  recommendCard: {
    alignItems: 'center',
    width: 100,
  },
  recommendPreview: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  recommendEmoji: { fontSize: 32 },
  recommendName: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  createCustomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginTop: Spacing.xl,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.gray[300],
  },
  createCustomIcon: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  createCustomPlus: {
    fontSize: 32,
    color: Colors.primary[500],
  },
  createCustomContent: { flex: 1 },
  createCustomTitle: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },
  createCustomDescription: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    marginTop: 2,
    lineHeight: 18,
  },
});

export default TemplatesScreen;
