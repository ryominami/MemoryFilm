// MemoryFilm - 思い出カレンダーコンポーネント
import React, { useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth, addMonths, subMonths } from 'date-fns';
import { ja } from 'date-fns/locale';
import { MemoryDay } from '@/types';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';

interface MemoryCalendarProps {
  memories: MemoryDay[];
  selectedDate?: Date;
  onSelectDate: (date: Date) => void;
  onMonthChange?: (year: number, month: number) => void;
}

export function MemoryCalendar({
  memories,
  selectedDate,
  onSelectDate,
  onMonthChange,
}: MemoryCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  // 月初めの曜日分の空白を追加
  const firstDayOfWeek = days[0].getDay();
  const emptyDays = Array(firstDayOfWeek).fill(null);

  const handlePrevMonth = () => {
    const newMonth = subMonths(currentMonth, 1);
    setCurrentMonth(newMonth);
    onMonthChange?.(newMonth.getFullYear(), newMonth.getMonth() + 1);
  };

  const handleNextMonth = () => {
    const newMonth = addMonths(currentMonth, 1);
    setCurrentMonth(newMonth);
    onMonthChange?.(newMonth.getFullYear(), newMonth.getMonth() + 1);
  };

  const getMemoryForDate = (date: Date): MemoryDay | undefined => {
    return memories.find((m) => isSameDay(new Date(m.date), date));
  };

  const weekDays = ['日', '月', '火', '水', '木', '金', '土'];

  return (
    <View style={styles.container}>
      {/* ヘッダー */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handlePrevMonth} style={styles.navButton}>
          <Text style={styles.navButtonText}>◀</Text>
        </TouchableOpacity>

        <Text style={styles.monthTitle}>
          {format(currentMonth, 'yyyy年 M月', { locale: ja })}
        </Text>

        <TouchableOpacity onPress={handleNextMonth} style={styles.navButton}>
          <Text style={styles.navButtonText}>▶</Text>
        </TouchableOpacity>
      </View>

      {/* 曜日ヘッダー */}
      <View style={styles.weekDaysRow}>
        {weekDays.map((day, index) => (
          <View key={day} style={styles.weekDayCell}>
            <Text
              style={[
                styles.weekDayText,
                index === 0 && styles.sundayText,
                index === 6 && styles.saturdayText,
              ]}
            >
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* カレンダーグリッド */}
      <View style={styles.daysGrid}>
        {/* 空白セル */}
        {emptyDays.map((_, index) => (
          <View key={`empty-${index}`} style={styles.dayCell} />
        ))}

        {/* 日付セル */}
        {days.map((date) => {
          const memory = getMemoryForDate(date);
          const isSelected = selectedDate && isSameDay(date, selectedDate);
          const isToday = isSameDay(date, new Date());
          const dayOfWeek = date.getDay();

          return (
            <TouchableOpacity
              key={date.toISOString()}
              style={[
                styles.dayCell,
                isSelected && styles.selectedCell,
                isToday && !isSelected && styles.todayCell,
              ]}
              onPress={() => onSelectDate(date)}
            >
              {/* サムネイル or 日付 */}
              {memory?.thumbnailUri ? (
                <View style={styles.thumbnailContainer}>
                  <Image
                    source={{ uri: memory.thumbnailUri }}
                    style={styles.thumbnail}
                    resizeMode="cover"
                  />
                  <View style={styles.thumbnailOverlay}>
                    <Text style={styles.thumbnailDate}>{date.getDate()}</Text>
                  </View>
                  {memory.mediaCount > 1 && (
                    <View style={styles.countBadge}>
                      <Text style={styles.countText}>{memory.mediaCount}</Text>
                    </View>
                  )}
                </View>
              ) : (
                <View style={styles.dateContainer}>
                  <Text
                    style={[
                      styles.dateText,
                      isSelected && styles.selectedDateText,
                      dayOfWeek === 0 && styles.sundayText,
                      dayOfWeek === 6 && styles.saturdayText,
                    ]}
                  >
                    {date.getDate()}
                  </Text>
                  {memory && memory.mediaCount > 0 && (
                    <View style={styles.memoryDot} />
                  )}
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* 選択された日の詳細 */}
      {selectedDate && (
        <View style={styles.selectedDateInfo}>
          <Text style={styles.selectedDateTitle}>
            {format(selectedDate, 'M月d日（E）', { locale: ja })}
          </Text>
          {(() => {
            const memory = getMemoryForDate(selectedDate);
            if (!memory) {
              return <Text style={styles.noMemoryText}>この日の思い出はありません</Text>;
            }
            return (
              <View style={styles.memoryInfo}>
                <Text style={styles.memoryCount}>
                  📷 {memory.mediaCount}枚の写真・動画
                </Text>
                {memory.hasProject && (
                  <Text style={styles.hasProject}>
                    🎬 作成済みの動画あり
                  </Text>
                )}
              </View>
            );
          })()}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    ...Shadows.md,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },

  navButton: {
    padding: Spacing.sm,
  },

  navButtonText: {
    fontSize: Typography.fontSize.lg,
    color: Colors.primary[500],
  },

  monthTitle: {
    fontSize: Typography.fontSize.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },

  weekDaysRow: {
    flexDirection: 'row',
    marginBottom: Spacing.sm,
  },

  weekDayCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },

  weekDayText: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.secondary,
  },

  sundayText: {
    color: Colors.error,
  },

  saturdayText: {
    color: Colors.secondary[500],
  },

  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    padding: 2,
  },

  selectedCell: {
    backgroundColor: Colors.primary[100],
    borderRadius: BorderRadius.md,
  },

  todayCell: {
    backgroundColor: Colors.accent.peach + '40',
    borderRadius: BorderRadius.md,
  },

  dateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dateText: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.regular,
    color: Colors.text.primary,
  },

  selectedDateText: {
    color: Colors.primary[600],
    fontFamily: Typography.fontFamily.bold,
  },

  memoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary[500],
    marginTop: 2,
  },

  thumbnailContainer: {
    flex: 1,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },

  thumbnail: {
    width: '100%',
    height: '100%',
  },

  thumbnailOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  thumbnailDate: {
    color: Colors.text.inverse,
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.bold,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  countBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: Colors.primary[500],
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },

  countText: {
    color: Colors.text.inverse,
    fontSize: 10,
    fontFamily: Typography.fontFamily.bold,
  },

  selectedDateInfo: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
  },

  selectedDateTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },

  noMemoryText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
  },

  memoryInfo: {
    gap: Spacing.xs,
  },

  memoryCount: {
    fontSize: Typography.fontSize.md,
    color: Colors.text.secondary,
  },

  hasProject: {
    fontSize: Typography.fontSize.md,
    color: Colors.primary[500],
  },
});

export default MemoryCalendar;
