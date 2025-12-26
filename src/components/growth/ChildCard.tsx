// MemoryFilm - 子供プロフィールカードコンポーネント
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Child } from '@/types';
import { Colors, BorderRadius, Typography, Shadows, Spacing } from '@/constants/theme';
import { formatAge } from '@/constants/milestones';

interface ChildCardProps {
  child: Child;
  onPress?: () => void;
  isSelected?: boolean;
  showAge?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ChildCard({
  child,
  onPress,
  isSelected = false,
  showAge = true,
  size = 'md',
}: ChildCardProps) {
  const avatarSize = AVATAR_SIZES[size];
  const genderColor = child.gender === 'boy'
    ? Colors.gender.boy
    : child.gender === 'girl'
    ? Colors.gender.girl
    : Colors.gender.neutral;

  const age = formatAge(new Date(child.birthDate));

  // デフォルトアバターの絵文字
  const defaultAvatar = child.gender === 'boy' ? '👦' : child.gender === 'girl' ? '👧' : '👶';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.container,
        styles[`container_${size}`],
        isSelected && styles.selected,
      ]}
    >
      <LinearGradient
        colors={isSelected
          ? [Colors.primary[100], Colors.primary[200]]
          : [genderColor + '40', genderColor + '20']
        }
        style={styles.gradient}
      >
        {/* アバター */}
        <View style={[styles.avatarContainer, { width: avatarSize, height: avatarSize }]}>
          {child.avatarUri ? (
            <Image
              source={{ uri: child.avatarUri }}
              style={styles.avatar}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.defaultAvatar, { backgroundColor: genderColor }]}>
              <Text style={[styles.avatarEmoji, { fontSize: avatarSize * 0.5 }]}>
                {defaultAvatar}
              </Text>
            </View>
          )}

          {/* 選択インジケーター */}
          {isSelected && (
            <View style={styles.selectedBadge}>
              <Text style={styles.selectedCheck}>✓</Text>
            </View>
          )}
        </View>

        {/* 名前と年齢 */}
        <View style={styles.info}>
          <Text style={[styles.name, styles[`name_${size}`]]} numberOfLines={1}>
            {child.nickname || child.name}
          </Text>
          {showAge && (
            <Text style={[styles.age, styles[`age_${size}`]]}>
              {age}
            </Text>
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const AVATAR_SIZES = {
  sm: 40,
  md: 60,
  lg: 80,
};

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    ...Shadows.md,
  },

  container_sm: {
    width: 100,
  },
  container_md: {
    width: 140,
  },
  container_lg: {
    width: 180,
  },

  selected: {
    borderWidth: 2,
    borderColor: Colors.primary[500],
  },

  gradient: {
    padding: Spacing.md,
    alignItems: 'center',
  },

  avatarContainer: {
    borderRadius: 9999,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },

  avatar: {
    width: '100%',
    height: '100%',
  },

  defaultAvatar: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarEmoji: {
    textAlign: 'center',
  },

  selectedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.background.primary,
  },

  selectedCheck: {
    color: Colors.text.inverse,
    fontSize: 12,
    fontWeight: 'bold',
  },

  info: {
    alignItems: 'center',
  },

  name: {
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    textAlign: 'center',
  },

  name_sm: {
    fontSize: Typography.fontSize.sm,
  },
  name_md: {
    fontSize: Typography.fontSize.md,
  },
  name_lg: {
    fontSize: Typography.fontSize.lg,
  },

  age: {
    fontFamily: Typography.fontFamily.regular,
    color: Colors.text.secondary,
    marginTop: 2,
  },

  age_sm: {
    fontSize: Typography.fontSize.xs,
  },
  age_md: {
    fontSize: Typography.fontSize.sm,
  },
  age_lg: {
    fontSize: Typography.fontSize.md,
  },
});

export default ChildCard;
