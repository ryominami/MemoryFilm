// MemoryFilm - カレンダー画面
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '@/constants/theme';
import { MemoryCalendar } from '@/components/calendar/MemoryCalendar';

export function CalendarScreen() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // ダミーの思い出データ
  const memories = [
    { date: new Date(), mediaCount: 5, videoCount: 1, hasProject: true, projectIds: ['1'], childIds: [] },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>思い出カレンダー</Text>
          <Text style={styles.subtitle}>日付をタップして思い出を見る</Text>
        </View>

        <MemoryCalendar
          memories={memories}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>128</Text>
            <Text style={styles.statLabel}>写真</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>24</Text>
            <Text style={styles.statLabel}>動画</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>作成した動画</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  content: { padding: Spacing.md },
  header: { marginBottom: Spacing.lg },
  title: { fontSize: Typography.fontSize.xxl, fontFamily: Typography.fontFamily.bold, color: Colors.text.primary },
  subtitle: { fontSize: Typography.fontSize.md, color: Colors.text.secondary, marginTop: 2 },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginTop: Spacing.xl, paddingVertical: Spacing.lg, backgroundColor: Colors.background.primary, borderRadius: 16 },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: Typography.fontSize.xxl, fontFamily: Typography.fontFamily.bold, color: Colors.primary[500] },
  statLabel: { fontSize: Typography.fontSize.sm, color: Colors.text.secondary, marginTop: 2 },
});

export default CalendarScreen;
