// MemoryFilm - 子供管理画面
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';
import { useChildStore } from '@/store';
import { ChildCard } from '@/components/growth/ChildCard';
import { Button } from '@/components/common/Button';
import { Child } from '@/types';

export function ChildrenScreen() {
  const { children, addChild, selectedChildId, setSelectedChild } = useChildStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newChildName, setNewChildName] = useState('');
  const [newChildGender, setNewChildGender] = useState<'boy' | 'girl' | 'other'>('boy');
  const [newChildBirthDate, setNewChildBirthDate] = useState('');

  const handleAddChild = () => {
    if (!newChildName.trim()) return;

    const newChild: Child = {
      id: Date.now().toString(),
      name: newChildName.trim(),
      birthDate: newChildBirthDate ? new Date(newChildBirthDate) : new Date(),
      gender: newChildGender,
      photoUri: undefined,
      milestones: [],
      createdAt: new Date(),
    };

    addChild(newChild);
    setShowAddModal(false);
    setNewChildName('');
    setNewChildBirthDate('');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>お子さま</Text>
          <Text style={styles.subtitle}>{children.length}人のお子さまを管理中</Text>
        </View>

        {/* 子供リスト */}
        {children.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>👶</Text>
            <Text style={styles.emptyTitle}>お子さまを追加しましょう</Text>
            <Text style={styles.emptyText}>
              お子さまを追加すると、成長記録や{'\n'}思い出の管理がより便利になります
            </Text>
          </View>
        ) : (
          <View style={styles.childrenList}>
            {children.map((child) => (
              <TouchableOpacity
                key={child.id}
                onPress={() => setSelectedChild(child.id)}
                style={[
                  styles.childCardWrapper,
                  selectedChildId === child.id && styles.childCardSelected,
                ]}
              >
                <ChildCard child={child} selected={selectedChildId === child.id} />
                {selectedChildId === child.id && (
                  <View style={styles.selectedBadge}>
                    <Text style={styles.selectedBadgeText}>選択中</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* 追加ボタン */}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowAddModal(true)}
        >
          <Text style={styles.addButtonIcon}>+</Text>
          <Text style={styles.addButtonText}>お子さまを追加</Text>
        </TouchableOpacity>

        {/* 成長記録セクション */}
        {selectedChildId && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>成長記録</Text>
            <View style={styles.growthCard}>
              <View style={styles.growthItem}>
                <Text style={styles.growthIcon}>📸</Text>
                <Text style={styles.growthNumber}>128</Text>
                <Text style={styles.growthLabel}>写真</Text>
              </View>
              <View style={styles.growthItem}>
                <Text style={styles.growthIcon}>🎬</Text>
                <Text style={styles.growthNumber}>24</Text>
                <Text style={styles.growthLabel}>動画</Text>
              </View>
              <View style={styles.growthItem}>
                <Text style={styles.growthIcon}>🏆</Text>
                <Text style={styles.growthNumber}>12</Text>
                <Text style={styles.growthLabel}>マイルストーン</Text>
              </View>
            </View>
          </View>
        )}

        {/* マイルストーン */}
        {selectedChildId && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>最近のマイルストーン</Text>
            <View style={styles.milestoneList}>
              <View style={styles.milestoneItem}>
                <Text style={styles.milestoneEmoji}>👣</Text>
                <View style={styles.milestoneInfo}>
                  <Text style={styles.milestoneName}>はじめてのあんよ</Text>
                  <Text style={styles.milestoneDate}>2024年3月15日</Text>
                </View>
              </View>
              <View style={styles.milestoneItem}>
                <Text style={styles.milestoneEmoji}>🗣️</Text>
                <View style={styles.milestoneInfo}>
                  <Text style={styles.milestoneName}>はじめての言葉</Text>
                  <Text style={styles.milestoneDate}>2024年2月20日</Text>
                </View>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* 追加モーダル */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>お子さまを追加</Text>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>お名前</Text>
              <TextInput
                style={styles.textInput}
                value={newChildName}
                onChangeText={setNewChildName}
                placeholder="お子さまのお名前"
                placeholderTextColor={Colors.text.tertiary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>性別</Text>
              <View style={styles.genderButtons}>
                {(['boy', 'girl', 'other'] as const).map((gender) => (
                  <TouchableOpacity
                    key={gender}
                    style={[
                      styles.genderButton,
                      newChildGender === gender && styles.genderButtonActive,
                    ]}
                    onPress={() => setNewChildGender(gender)}
                  >
                    <Text style={styles.genderEmoji}>
                      {gender === 'boy' ? '👦' : gender === 'girl' ? '👧' : '👶'}
                    </Text>
                    <Text
                      style={[
                        styles.genderText,
                        newChildGender === gender && styles.genderTextActive,
                      ]}
                    >
                      {gender === 'boy' ? '男の子' : gender === 'girl' ? '女の子' : 'その他'}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>生年月日</Text>
              <TextInput
                style={styles.textInput}
                value={newChildBirthDate}
                onChangeText={setNewChildBirthDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={Colors.text.tertiary}
              />
            </View>

            <View style={styles.modalButtons}>
              <Button
                title="キャンセル"
                onPress={() => setShowAddModal(false)}
                variant="outline"
                style={styles.modalButton}
              />
              <Button
                title="追加"
                onPress={handleAddChild}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  content: { padding: Spacing.md },
  header: { marginBottom: Spacing.lg },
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
  emptyState: {
    alignItems: 'center',
    padding: Spacing.xl,
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.xl,
  },
  emptyEmoji: { fontSize: 64, marginBottom: Spacing.md },
  emptyTitle: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },
  emptyText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  childrenList: { gap: Spacing.md, marginBottom: Spacing.lg },
  childCardWrapper: { borderRadius: BorderRadius.xl, overflow: 'hidden' },
  childCardSelected: { borderWidth: 2, borderColor: Colors.primary[500] },
  selectedBadge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.primary[500],
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  selectedBadgeText: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.inverse,
    fontFamily: Typography.fontFamily.medium,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.gray[300],
    marginBottom: Spacing.lg,
  },
  addButtonIcon: {
    fontSize: 24,
    color: Colors.primary[500],
    marginRight: Spacing.sm,
  },
  addButtonText: {
    fontSize: Typography.fontSize.md,
    color: Colors.primary[500],
    fontFamily: Typography.fontFamily.medium,
  },
  section: { marginBottom: Spacing.lg },
  sectionTitle: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  growthCard: {
    flexDirection: 'row',
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    justifyContent: 'space-around',
    ...Shadows.sm,
  },
  growthItem: { alignItems: 'center' },
  growthIcon: { fontSize: 24, marginBottom: 4 },
  growthNumber: {
    fontSize: Typography.fontSize.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.primary[500],
  },
  growthLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.secondary,
  },
  milestoneList: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  milestoneItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  milestoneEmoji: { fontSize: 32, marginRight: Spacing.md },
  milestoneInfo: { flex: 1 },
  milestoneName: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.primary,
  },
  milestoneDate: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.background.primary,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  modalTitle: {
    fontSize: Typography.fontSize.xl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  inputGroup: { marginBottom: Spacing.md },
  inputLabel: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.secondary,
    marginBottom: Spacing.xs,
  },
  textInput: {
    backgroundColor: Colors.gray[100],
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    fontSize: Typography.fontSize.md,
    color: Colors.text.primary,
  },
  genderButtons: { flexDirection: 'row', gap: Spacing.sm },
  genderButton: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.gray[100],
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  genderButtonActive: {
    borderColor: Colors.primary[500],
    backgroundColor: Colors.primary[50],
  },
  genderEmoji: { fontSize: 24, marginBottom: 4 },
  genderText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  genderTextActive: { color: Colors.primary[500] },
  modalButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  modalButton: { flex: 1 },
});

export default ChildrenScreen;
