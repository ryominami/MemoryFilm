// MemoryFilm - プレビュー画面
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';
import { Button } from '@/components/common/Button';

export function PreviewScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { projectId } = route.params as { projectId: string };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.videoContainer}>
        <View style={styles.videoPlaceholder}>
          <Text style={styles.playIcon}>▶</Text>
          <Text style={styles.playText}>タップして再生</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <View style={styles.progress}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '30%' }]} />
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>0:18</Text>
            <Text style={styles.timeText}>1:00</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>🔄</Text>
            <Text style={styles.actionText}>編集に戻る</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>🎵</Text>
            <Text style={styles.actionText}>BGM変更</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📝</Text>
            <Text style={styles.actionText}>テキスト追加</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="保存・共有"
          onPress={() => {}}
          fullWidth
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.gray[900] },
  videoContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  videoPlaceholder: { alignItems: 'center' },
  playIcon: { fontSize: 64, color: Colors.text.inverse, opacity: 0.8 },
  playText: { fontSize: Typography.fontSize.md, color: Colors.text.inverse, opacity: 0.6, marginTop: Spacing.sm },
  controls: { padding: Spacing.md },
  progress: { marginBottom: Spacing.lg },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2 },
  progressFill: { height: '100%', backgroundColor: Colors.primary[500], borderRadius: 2 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  timeText: { fontSize: Typography.fontSize.xs, color: Colors.text.inverse, opacity: 0.7 },
  actions: { flexDirection: 'row', justifyContent: 'space-around' },
  actionButton: { alignItems: 'center' },
  actionIcon: { fontSize: 24, marginBottom: 4 },
  actionText: { fontSize: Typography.fontSize.xs, color: Colors.text.inverse },
  footer: { padding: Spacing.md, paddingBottom: Spacing.xl, backgroundColor: Colors.background.primary },
});

export default PreviewScreen;
