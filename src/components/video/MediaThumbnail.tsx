// MemoryFilm - メディアサムネイルコンポーネント
import React from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { MediaItem } from '@/types';
import { Colors, BorderRadius, Typography } from '@/constants/theme';

interface MediaThumbnailProps {
  item: MediaItem;
  size?: 'sm' | 'md' | 'lg';
  selected?: boolean;
  selectionIndex?: number;
  onPress?: () => void;
  onLongPress?: () => void;
  showDuration?: boolean;
  showDelete?: boolean;
  onDelete?: () => void;
}

export function MediaThumbnail({
  item,
  size = 'md',
  selected = false,
  selectionIndex,
  onPress,
  onLongPress,
  showDuration = true,
  showDelete = false,
  onDelete,
}: MediaThumbnailProps) {
  const sizeValue = SIZE_MAP[size];

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.8}
      style={[
        styles.container,
        { width: sizeValue, height: sizeValue },
        selected && styles.selected,
      ]}
    >
      <Image
        source={{ uri: item.thumbnailUri || item.uri }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* 動画の場合は再生アイコンと時間を表示 */}
      {item.type === 'video' && (
        <>
          <View style={styles.playIcon}>
            <Text style={styles.playIconText}>▶</Text>
          </View>
          {showDuration && item.duration && (
            <BlurView intensity={30} style={styles.durationBadge}>
              <Text style={styles.durationText}>
                {formatDuration(item.duration)}
              </Text>
            </BlurView>
          )}
        </>
      )}

      {/* 選択状態 */}
      {selected && (
        <View style={styles.selectedOverlay}>
          <View style={styles.checkCircle}>
            {selectionIndex !== undefined ? (
              <Text style={styles.selectionNumber}>{selectionIndex + 1}</Text>
            ) : (
              <Text style={styles.checkMark}>✓</Text>
            )}
          </View>
        </View>
      )}

      {/* 削除ボタン */}
      {showDelete && onDelete && (
        <TouchableOpacity
          onPress={onDelete}
          style={styles.deleteButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.deleteIcon}>×</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const SIZE_MAP = {
  sm: 60,
  md: 100,
  lg: 150,
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    backgroundColor: Colors.gray[200],
  },

  image: {
    width: '100%',
    height: '100%',
  },

  selected: {
    borderWidth: 3,
    borderColor: Colors.primary[500],
  },

  selectedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 107, 107, 0.3)',
    alignItems: 'flex-end',
    padding: 6,
  },

  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkMark: {
    color: Colors.text.inverse,
    fontSize: 14,
    fontWeight: 'bold',
  },

  selectionNumber: {
    color: Colors.text.inverse,
    fontSize: 12,
    fontFamily: Typography.fontFamily.bold,
  },

  playIcon: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -15,
    marginLeft: -15,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  playIconText: {
    color: Colors.text.inverse,
    fontSize: 12,
    marginLeft: 2,
  },

  durationBadge: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    overflow: 'hidden',
  },

  durationText: {
    color: Colors.text.inverse,
    fontSize: Typography.fontSize.xs,
    fontFamily: Typography.fontFamily.medium,
  },

  deleteButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.error,
    alignItems: 'center',
    justifyContent: 'center',
  },

  deleteIcon: {
    color: Colors.text.inverse,
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: -2,
  },
});

export default MediaThumbnail;
