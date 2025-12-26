// MemoryFilm - アプリナビゲーション
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography } from '@/constants/theme';
import { RootStackParamList } from '@/types';

// スクリーンのインポート（実装後に追加）
import HomeScreen from '@/screens/HomeScreen';
import CreateScreen from '@/screens/CreateScreen';
import SelectMediaScreen from '@/screens/SelectMediaScreen';
import EditScreen from '@/screens/EditScreen';
import PreviewScreen from '@/screens/PreviewScreen';
import GalleryScreen from '@/screens/GalleryScreen';
import CalendarScreen from '@/screens/CalendarScreen';
import ChildrenScreen from '@/screens/ChildrenScreen';
import SettingsScreen from '@/screens/SettingsScreen';
import TemplatesScreen from '@/screens/TemplatesScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// タブアイコンコンポーネント
function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={styles.tabIconContainer}>
      <Text style={[styles.tabEmoji, focused && styles.tabEmojiActive]}>{emoji}</Text>
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>{label}</Text>
    </View>
  );
}

// メインタブナビゲーター
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🏠" label="ホーム" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="GalleryTab"
        component={GalleryScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🎬" label="ギャラリー" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="CreateTab"
        component={CreateScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.createButton}>
              <Text style={styles.createButtonText}>＋</Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="CalendarTab"
        component={CalendarScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="📅" label="カレンダー" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="ChildrenTab"
        component={ChildrenScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="👶" label="こども" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// メインスタックナビゲーター
export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.background.primary,
          },
          headerTintColor: Colors.text.primary,
          headerTitleStyle: {
            fontFamily: Typography.fontFamily.bold,
          },
          headerBackTitle: '戻る',
        }}
      >
        {/* メインタブ */}
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{ headerShown: false }}
        />

        {/* 作成フロー */}
        <Stack.Screen
          name="SelectMedia"
          component={SelectMediaScreen}
          options={{ title: '写真・動画を選択' }}
        />
        <Stack.Screen
          name="Edit"
          component={EditScreen}
          options={{ title: '編集' }}
        />
        <Stack.Screen
          name="Preview"
          component={PreviewScreen}
          options={{ title: 'プレビュー' }}
        />

        {/* テンプレート */}
        <Stack.Screen
          name="Templates"
          component={TemplatesScreen}
          options={{ title: 'テンプレート' }}
        />

        {/* 設定 */}
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: '設定' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    height: 80,
    paddingTop: 8,
    paddingBottom: 20,
  },

  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabEmoji: {
    fontSize: 24,
    opacity: 0.5,
  },

  tabEmojiActive: {
    opacity: 1,
  },

  tabLabel: {
    fontSize: Typography.fontSize.xs,
    color: Colors.text.tertiary,
    marginTop: 2,
  },

  tabLabelActive: {
    color: Colors.primary[500],
    fontFamily: Typography.fontFamily.medium,
  },

  createButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: Colors.primary[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  createButtonText: {
    fontSize: 32,
    color: Colors.text.inverse,
    fontWeight: '300',
    marginTop: -2,
  },
});

export default AppNavigator;
