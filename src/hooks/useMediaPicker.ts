// MemoryFilm - メディアピッカーフック
import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { v4 as uuidv4 } from 'uuid';
import { MediaItem, MediaType } from '@/types';

interface UseMediaPickerOptions {
  maxItems?: number;
  maxDuration?: number; // 秒
  includeVideo?: boolean;
  includePhoto?: boolean;
}

interface UseMediaPickerResult {
  selectedMedia: MediaItem[];
  isLoading: boolean;
  error: string | null;
  totalDuration: number;
  pickFromLibrary: () => Promise<void>;
  pickFromCamera: () => Promise<void>;
  removeMedia: (id: string) => void;
  reorderMedia: (fromIndex: number, toIndex: number) => void;
  clearSelection: () => void;
}

export function useMediaPicker(options: UseMediaPickerOptions = {}): UseMediaPickerResult {
  const {
    maxItems = 30,
    maxDuration = 120, // 動画の最大時間（秒）
    includeVideo = true,
    includePhoto = true,
  } = options;

  const [selectedMedia, setSelectedMedia] = useState<MediaItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 合計動画時間を計算
  const totalDuration = selectedMedia.reduce((sum, item) => {
    return sum + (item.type === 'video' ? item.duration || 0 : 0);
  }, 0);

  // カメラロールから選択
  const pickFromLibrary = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // 権限を確認
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        setError('写真・動画へのアクセス権限が必要です');
        return;
      }

      // メディアタイプを設定
      let mediaTypes: ImagePicker.MediaTypeOptions;
      if (includePhoto && includeVideo) {
        mediaTypes = ImagePicker.MediaTypeOptions.All;
      } else if (includeVideo) {
        mediaTypes = ImagePicker.MediaTypeOptions.Videos;
      } else {
        mediaTypes = ImagePicker.MediaTypeOptions.Images;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes,
        allowsMultipleSelection: true,
        selectionLimit: maxItems - selectedMedia.length,
        quality: 0.8,
        videoMaxDuration: maxDuration,
      });

      if (result.canceled) {
        return;
      }

      // 選択されたメディアを変換
      const newMedia: MediaItem[] = result.assets.map((asset) => ({
        id: uuidv4(),
        uri: asset.uri,
        type: (asset.type === 'video' ? 'video' : 'photo') as MediaType,
        duration: asset.duration ? asset.duration / 1000 : undefined, // ミリ秒を秒に変換
        width: asset.width,
        height: asset.height,
        createdAt: new Date(),
      }));

      // 上限チェック
      const canAdd = maxItems - selectedMedia.length;
      const toAdd = newMedia.slice(0, canAdd);

      setSelectedMedia((prev) => [...prev, ...toAdd]);
    } catch (err) {
      console.error('Media picker error:', err);
      setError('メディアの選択中にエラーが発生しました');
    } finally {
      setIsLoading(false);
    }
  }, [maxItems, maxDuration, includePhoto, includeVideo, selectedMedia.length]);

  // カメラで撮影
  const pickFromCamera = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      // カメラ権限を確認
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        setError('カメラへのアクセス権限が必要です');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: includeVideo
          ? ImagePicker.MediaTypeOptions.All
          : ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
        videoMaxDuration: maxDuration,
      });

      if (result.canceled) {
        return;
      }

      const asset = result.assets[0];
      const newMedia: MediaItem = {
        id: uuidv4(),
        uri: asset.uri,
        type: (asset.type === 'video' ? 'video' : 'photo') as MediaType,
        duration: asset.duration ? asset.duration / 1000 : undefined,
        width: asset.width,
        height: asset.height,
        createdAt: new Date(),
      };

      if (selectedMedia.length < maxItems) {
        setSelectedMedia((prev) => [...prev, newMedia]);
      } else {
        setError(`最大${maxItems}件まで選択できます`);
      }
    } catch (err) {
      console.error('Camera error:', err);
      setError('カメラの起動中にエラーが発生しました');
    } finally {
      setIsLoading(false);
    }
  }, [maxItems, maxDuration, includeVideo, selectedMedia.length]);

  // メディアを削除
  const removeMedia = useCallback((id: string) => {
    setSelectedMedia((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // メディアを並び替え
  const reorderMedia = useCallback((fromIndex: number, toIndex: number) => {
    setSelectedMedia((prev) => {
      const newList = [...prev];
      const [removed] = newList.splice(fromIndex, 1);
      newList.splice(toIndex, 0, removed);
      return newList;
    });
  }, []);

  // 選択をクリア
  const clearSelection = useCallback(() => {
    setSelectedMedia([]);
    setError(null);
  }, []);

  return {
    selectedMedia,
    isLoading,
    error,
    totalDuration,
    pickFromLibrary,
    pickFromCamera,
    removeMedia,
    reorderMedia,
    clearSelection,
  };
}

export default useMediaPicker;
