// MemoryFilm - ギャラリー画面
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';
import { useProjectStore } from '@/store';

export function GalleryScreen() {
  const navigation = useNavigation();
  const { projects } = useProjectStore();

  const completedProjects = projects.filter((p) => p.status === 'completed');
  const draftProjects = projects.filter((p) => p.status === 'draft');

  const renderProject = ({ item }) => (
    <TouchableOpacity
      style={styles.projectCard}
      onPress={() => navigation.navigate('Preview', { projectId: item.id })}
    >
      {item.thumbnailUri ? (
        <Image source={{ uri: item.thumbnailUri }} style={styles.thumbnail} />
      ) : (
        <View style={styles.placeholderThumbnail}>
          <Text style={styles.placeholderIcon}>🎬</Text>
        </View>
      )}
      <View style={styles.projectInfo}>
        <Text style={styles.projectName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.projectDate}>
          {new Date(item.updatedAt).toLocaleDateString('ja-JP')}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>ギャラリー</Text>
        <Text style={styles.subtitle}>{projects.length}本の動画</Text>
      </View>

      {projects.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🎬</Text>
          <Text style={styles.emptyTitle}>まだ動画がありません</Text>
          <Text style={styles.emptyText}>素敵な思い出動画を作成しましょう</Text>
        </View>
      ) : (
        <FlatList
          data={projects}
          renderItem={renderProject}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  header: { padding: Spacing.md },
  title: { fontSize: Typography.fontSize.xxl, fontFamily: Typography.fontFamily.bold, color: Colors.text.primary },
  subtitle: { fontSize: Typography.fontSize.md, color: Colors.text.secondary, marginTop: 2 },
  grid: { padding: Spacing.md, paddingTop: 0 },
  row: { justifyContent: 'space-between', marginBottom: Spacing.md },
  projectCard: { width: '48%', backgroundColor: Colors.background.primary, borderRadius: BorderRadius.lg, overflow: 'hidden', ...Shadows.md },
  thumbnail: { width: '100%', aspectRatio: 9 / 16 },
  placeholderThumbnail: { width: '100%', aspectRatio: 9 / 16, backgroundColor: Colors.gray[200], alignItems: 'center', justifyContent: 'center' },
  placeholderIcon: { fontSize: 32 },
  projectInfo: { padding: Spacing.sm },
  projectName: { fontSize: Typography.fontSize.sm, fontFamily: Typography.fontFamily.medium, color: Colors.text.primary },
  projectDate: { fontSize: Typography.fontSize.xs, color: Colors.text.tertiary, marginTop: 2 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl },
  emptyEmoji: { fontSize: 64, marginBottom: Spacing.md },
  emptyTitle: { fontSize: Typography.fontSize.lg, fontFamily: Typography.fontFamily.bold, color: Colors.text.primary },
  emptyText: { fontSize: Typography.fontSize.sm, color: Colors.text.secondary, marginTop: Spacing.xs },
});

export default GalleryScreen;
