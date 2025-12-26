// MemoryFilm - アプリエントリーポイント
import React, { useEffect, useCallback } from 'react';
import { StatusBar, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import * as Font from 'expo-font';
import { AppNavigator } from '@/navigation/AppNavigator';

// 開発中の警告を抑制
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
]);

// スプラッシュスクリーンを保持
SplashScreen.preventAutoHideAsync();

export default function App() {
  const [appIsReady, setAppIsReady] = React.useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        // フォントをロード（必要に応じて）
        // await Font.loadAsync({
        //   'NotoSansJP-Regular': require('./assets/fonts/NotoSansJP-Regular.ttf'),
        //   'NotoSansJP-Medium': require('./assets/fonts/NotoSansJP-Medium.ttf'),
        //   'NotoSansJP-Bold': require('./assets/fonts/NotoSansJP-Bold.ttf'),
        // });

        // その他の初期化処理
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync();
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <AppNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
