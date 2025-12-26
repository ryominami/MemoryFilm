// MemoryFilm - メディア選択画面
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '@/constants/theme';

export function SelectMediaScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>📷 メディア選択</Text>
        <Text style={styles.subtitle}>写真と動画を選んでください</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.lg },
  title: { fontSize: Typography.fontSize.xxl, fontFamily: Typography.fontFamily.bold, color: Colors.text.primary },
  subtitle: { fontSize: Typography.fontSize.md, color: Colors.text.secondary, marginTop: Spacing.sm },
});

export default SelectMediaScreen;
