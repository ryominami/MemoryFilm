// MemoryFilm - 設定画面
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '@/constants/theme';

interface SettingItemProps {
  icon: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  hasSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
  showArrow?: boolean;
}

function SettingItem({
  icon,
  title,
  subtitle,
  onPress,
  hasSwitch,
  switchValue,
  onSwitchChange,
  showArrow = true,
}: SettingItemProps) {
  return (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={onPress}
      disabled={hasSwitch}
    >
      <Text style={styles.settingIcon}>{icon}</Text>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {hasSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: Colors.gray[300], true: Colors.primary[300] }}
          thumbColor={switchValue ? Colors.primary[500] : Colors.gray[100]}
        />
      ) : showArrow ? (
        <Text style={styles.settingArrow}>›</Text>
      ) : null}
    </TouchableOpacity>
  );
}

export function SettingsScreen() {
  const [autoSave, setAutoSave] = React.useState(true);
  const [notifications, setNotifications] = React.useState(true);
  const [highQuality, setHighQuality] = React.useState(false);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>設定</Text>
        </View>

        {/* アカウント */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>アカウント</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon="👤"
              title="プロフィール"
              subtitle="名前・メールアドレス"
              onPress={() => {}}
            />
            <SettingItem
              icon="👨‍👩‍👧‍👦"
              title="家族共有"
              subtitle="3人のメンバー"
              onPress={() => {}}
            />
            <SettingItem
              icon="☁️"
              title="クラウドバックアップ"
              subtitle="iCloud"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* 動画設定 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>動画設定</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon="📺"
              title="デフォルト画質"
              subtitle="1080p HD"
              onPress={() => {}}
            />
            <SettingItem
              icon="⏱️"
              title="デフォルト動画長"
              subtitle="60秒"
              onPress={() => {}}
            />
            <SettingItem
              icon="🎨"
              title="高画質モード"
              subtitle="より高品質なエクスポート（時間がかかります）"
              hasSwitch
              switchValue={highQuality}
              onSwitchChange={setHighQuality}
            />
          </View>
        </View>

        {/* アプリ設定 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>アプリ設定</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon="💾"
              title="自動保存"
              subtitle="編集中の動画を自動保存"
              hasSwitch
              switchValue={autoSave}
              onSwitchChange={setAutoSave}
            />
            <SettingItem
              icon="🔔"
              title="通知"
              subtitle="マイルストーンリマインダー"
              hasSwitch
              switchValue={notifications}
              onSwitchChange={setNotifications}
            />
            <SettingItem
              icon="🌐"
              title="言語"
              subtitle="日本語"
              onPress={() => {}}
            />
            <SettingItem
              icon="🎨"
              title="テーマ"
              subtitle="システム設定に従う"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* ストレージ */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ストレージ</Text>
          <View style={styles.sectionContent}>
            <View style={styles.storageCard}>
              <View style={styles.storageHeader}>
                <Text style={styles.storageTitle}>使用中のストレージ</Text>
                <Text style={styles.storageValue}>2.4 GB / 5 GB</Text>
              </View>
              <View style={styles.storageBar}>
                <View style={[styles.storageFill, { width: '48%' }]} />
              </View>
              <View style={styles.storageDetails}>
                <View style={styles.storageDetail}>
                  <View style={[styles.storageDot, { backgroundColor: Colors.primary[500] }]} />
                  <Text style={styles.storageLabel}>動画 1.8 GB</Text>
                </View>
                <View style={styles.storageDetail}>
                  <View style={[styles.storageDot, { backgroundColor: Colors.accent.mint }]} />
                  <Text style={styles.storageLabel}>写真 0.6 GB</Text>
                </View>
              </View>
            </View>
            <SettingItem
              icon="🗑️"
              title="キャッシュをクリア"
              subtitle="256 MB"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* サポート */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>サポート</Text>
          <View style={styles.sectionContent}>
            <SettingItem
              icon="❓"
              title="ヘルプ・使い方"
              onPress={() => {}}
            />
            <SettingItem
              icon="💬"
              title="お問い合わせ"
              onPress={() => {}}
            />
            <SettingItem
              icon="⭐"
              title="アプリを評価"
              onPress={() => {}}
            />
            <SettingItem
              icon="📜"
              title="利用規約"
              onPress={() => {}}
            />
            <SettingItem
              icon="🔒"
              title="プライバシーポリシー"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* アプリ情報 */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>MemoryFilm</Text>
          <Text style={styles.appVersion}>バージョン 1.0.0</Text>
          <Text style={styles.appCopyright}>© 2024 MemoryFilm</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background.secondary },
  content: { padding: Spacing.md, paddingBottom: Spacing.xxl },
  header: { marginBottom: Spacing.lg },
  title: {
    fontSize: Typography.fontSize.xxl,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.text.primary,
  },
  section: { marginBottom: Spacing.lg },
  sectionTitle: {
    fontSize: Typography.fontSize.sm,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.tertiary,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  sectionContent: {
    backgroundColor: Colors.background.primary,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.sm,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[100],
  },
  settingIcon: { fontSize: 24, marginRight: Spacing.md },
  settingContent: { flex: 1 },
  settingTitle: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.primary,
  },
  settingSubtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  settingArrow: {
    fontSize: 20,
    color: Colors.text.tertiary,
  },
  storageCard: { padding: Spacing.md },
  storageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  storageTitle: {
    fontSize: Typography.fontSize.md,
    fontFamily: Typography.fontFamily.medium,
    color: Colors.text.primary,
  },
  storageValue: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.secondary,
  },
  storageBar: {
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  storageFill: {
    height: '100%',
    backgroundColor: Colors.primary[500],
    borderRadius: 4,
  },
  storageDetails: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  storageDetail: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  storageDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.xs,
  },
  storageLabel: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    padding: Spacing.lg,
  },
  appName: {
    fontSize: Typography.fontSize.lg,
    fontFamily: Typography.fontFamily.bold,
    color: Colors.primary[500],
  },
  appVersion: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text.tertiary,
    marginTop: 4,
  },
  appCopyright: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
});

export default SettingsScreen;
