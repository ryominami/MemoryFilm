// MemoryFilm - プロジェクト状態管理
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import {
  VideoProject,
  MediaItem,
  TimelineItem,
  MusicTrack,
  VideoStyle,
  AIEditConfig,
  AIAnalysisResult,
} from '@/types';

interface ProjectState {
  // 現在のプロジェクト
  currentProject: VideoProject | null;

  // 全プロジェクト一覧
  projects: VideoProject[];

  // AI解析結果
  aiAnalysis: AIAnalysisResult | null;

  // 処理状態
  isProcessing: boolean;
  processingProgress: number;

  // アクション
  createProject: (name: string, style: VideoStyle, childId?: string) => VideoProject;
  updateProject: (id: string, updates: Partial<VideoProject>) => void;
  deleteProject: (id: string) => void;
  setCurrentProject: (project: VideoProject | null) => void;

  // メディア操作
  addMedia: (projectId: string, media: MediaItem[]) => void;
  removeMedia: (projectId: string, mediaId: string) => void;
  reorderMedia: (projectId: string, fromIndex: number, toIndex: number) => void;

  // タイムライン操作
  updateTimeline: (projectId: string, timeline: TimelineItem[]) => void;
  updateTimelineItem: (projectId: string, itemId: string, updates: Partial<TimelineItem>) => void;

  // 音楽
  setMusic: (projectId: string, music: MusicTrack | undefined) => void;

  // AI処理
  setAIAnalysis: (analysis: AIAnalysisResult | null) => void;
  applyAIEdit: (projectId: string, config: AIEditConfig) => Promise<void>;

  // 処理状態
  setProcessing: (isProcessing: boolean, progress?: number) => void;

  // エクスポート
  completeProject: (projectId: string, outputUri: string, thumbnailUri: string) => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      currentProject: null,
      projects: [],
      aiAnalysis: null,
      isProcessing: false,
      processingProgress: 0,

      createProject: (name, style, childId) => {
        const newProject: VideoProject = {
          id: uuidv4(),
          name,
          createdAt: new Date(),
          updatedAt: new Date(),
          media: [],
          timeline: [],
          style,
          childId,
          status: 'draft',
        };

        set((state) => ({
          projects: [newProject, ...state.projects],
          currentProject: newProject,
        }));

        return newProject;
      },

      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
          ),
          currentProject:
            state.currentProject?.id === id
              ? { ...state.currentProject, ...updates, updatedAt: new Date() }
              : state.currentProject,
        }));
      },

      deleteProject: (id) => {
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          currentProject: state.currentProject?.id === id ? null : state.currentProject,
        }));
      },

      setCurrentProject: (project) => {
        set({ currentProject: project });
      },

      addMedia: (projectId, media) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? { ...p, media: [...p.media, ...media], updatedAt: new Date() }
              : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? {
                  ...state.currentProject,
                  media: [...state.currentProject.media, ...media],
                  updatedAt: new Date(),
                }
              : state.currentProject,
        }));
      },

      removeMedia: (projectId, mediaId) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  media: p.media.filter((m) => m.id !== mediaId),
                  timeline: p.timeline.filter((t) => t.mediaId !== mediaId),
                  updatedAt: new Date(),
                }
              : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? {
                  ...state.currentProject,
                  media: state.currentProject.media.filter((m) => m.id !== mediaId),
                  timeline: state.currentProject.timeline.filter((t) => t.mediaId !== mediaId),
                  updatedAt: new Date(),
                }
              : state.currentProject,
        }));
      },

      reorderMedia: (projectId, fromIndex, toIndex) => {
        set((state) => {
          const project = state.projects.find((p) => p.id === projectId);
          if (!project) return state;

          const newMedia = [...project.media];
          const [moved] = newMedia.splice(fromIndex, 1);
          newMedia.splice(toIndex, 0, moved);

          return {
            projects: state.projects.map((p) =>
              p.id === projectId ? { ...p, media: newMedia, updatedAt: new Date() } : p
            ),
            currentProject:
              state.currentProject?.id === projectId
                ? { ...state.currentProject, media: newMedia, updatedAt: new Date() }
                : state.currentProject,
          };
        });
      },

      updateTimeline: (projectId, timeline) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, timeline, updatedAt: new Date() } : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? { ...state.currentProject, timeline, updatedAt: new Date() }
              : state.currentProject,
        }));
      },

      updateTimelineItem: (projectId, itemId, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  timeline: p.timeline.map((t) => (t.id === itemId ? { ...t, ...updates } : t)),
                  updatedAt: new Date(),
                }
              : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? {
                  ...state.currentProject,
                  timeline: state.currentProject.timeline.map((t) =>
                    t.id === itemId ? { ...t, ...updates } : t
                  ),
                  updatedAt: new Date(),
                }
              : state.currentProject,
        }));
      },

      setMusic: (projectId, music) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, music, updatedAt: new Date() } : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? { ...state.currentProject, music, updatedAt: new Date() }
              : state.currentProject,
        }));
      },

      setAIAnalysis: (analysis) => {
        set({ aiAnalysis: analysis });
      },

      applyAIEdit: async (projectId, config) => {
        const { setProcessing, updateTimeline, setMusic, updateProject } = get();
        const project = get().projects.find((p) => p.id === projectId);
        if (!project) return;

        setProcessing(true, 0);
        updateProject(projectId, { status: 'processing' });

        try {
          // AI編集ロジックはservicesで実装
          // ここではタイムライン生成のシミュレーション
          const analysis = get().aiAnalysis;

          if (analysis) {
            // AI推奨順序でタイムラインを生成
            const totalDuration = config.targetDuration;
            const itemDuration = totalDuration / analysis.suggestedOrder.length;

            const timeline: TimelineItem[] = analysis.suggestedOrder.map((mediaId, index) => ({
              id: uuidv4(),
              mediaId,
              startTime: index * itemDuration,
              duration: itemDuration,
              transition: config.autoTransitions ? 'fade' : 'none',
              filter: config.autoFilters ? 'warm' : 'none',
            }));

            updateTimeline(projectId, timeline);
          }

          setProcessing(false, 100);
          updateProject(projectId, { status: 'draft' });
        } catch (error) {
          setProcessing(false);
          updateProject(projectId, { status: 'error' });
          throw error;
        }
      },

      setProcessing: (isProcessing, progress = 0) => {
        set({ isProcessing, processingProgress: progress });
      },

      completeProject: (projectId, outputUri, thumbnailUri) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? { ...p, status: 'completed', outputUri, thumbnailUri, updatedAt: new Date() }
              : p
          ),
          currentProject:
            state.currentProject?.id === projectId
              ? {
                  ...state.currentProject,
                  status: 'completed',
                  outputUri,
                  thumbnailUri,
                  updatedAt: new Date(),
                }
              : state.currentProject,
        }));
      },
    }),
    {
      name: 'memory-film-projects',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        projects: state.projects,
      }),
    }
  )
);

export default useProjectStore;
