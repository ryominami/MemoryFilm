// MemoryFilm - 子供プロフィール・成長記録の状態管理
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import { Child, GrowthRecord, Milestone, MilestoneType } from '@/types';

interface ChildState {
  // 子供一覧
  children: Child[];

  // 成長記録
  growthRecords: GrowthRecord[];

  // マイルストーン
  milestones: Milestone[];

  // 現在選択中の子供
  selectedChildId: string | null;

  // 子供管理
  addChild: (child: Omit<Child, 'id' | 'createdAt'>) => Child;
  updateChild: (id: string, updates: Partial<Child>) => void;
  deleteChild: (id: string) => void;
  setSelectedChild: (id: string | null) => void;

  // 成長記録管理
  addGrowthRecord: (record: Omit<GrowthRecord, 'id'>) => GrowthRecord;
  updateGrowthRecord: (id: string, updates: Partial<GrowthRecord>) => void;
  deleteGrowthRecord: (id: string) => void;
  getGrowthRecordsByChild: (childId: string) => GrowthRecord[];

  // マイルストーン管理
  addMilestone: (milestone: Omit<Milestone, 'id'>) => Milestone;
  updateMilestone: (id: string, updates: Partial<Milestone>) => void;
  deleteMilestone: (id: string) => void;
  getMilestonesByChild: (childId: string) => Milestone[];
  getMilestonesByType: (childId: string, type: MilestoneType) => Milestone | undefined;

  // ヘルパー
  getChild: (id: string) => Child | undefined;
  getLatestGrowthRecord: (childId: string) => GrowthRecord | undefined;
}

export const useChildStore = create<ChildState>()(
  persist(
    (set, get) => ({
      children: [],
      growthRecords: [],
      milestones: [],
      selectedChildId: null,

      addChild: (childData) => {
        const newChild: Child = {
          ...childData,
          id: uuidv4(),
          createdAt: new Date(),
        };

        set((state) => ({
          children: [...state.children, newChild],
          selectedChildId: state.selectedChildId || newChild.id,
        }));

        return newChild;
      },

      updateChild: (id, updates) => {
        set((state) => ({
          children: state.children.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        }));
      },

      deleteChild: (id) => {
        set((state) => ({
          children: state.children.filter((c) => c.id !== id),
          growthRecords: state.growthRecords.filter((r) => r.childId !== id),
          milestones: state.milestones.filter((m) => m.childId !== id),
          selectedChildId: state.selectedChildId === id ? null : state.selectedChildId,
        }));
      },

      setSelectedChild: (id) => {
        set({ selectedChildId: id });
      },

      addGrowthRecord: (recordData) => {
        const newRecord: GrowthRecord = {
          ...recordData,
          id: uuidv4(),
        };

        set((state) => ({
          growthRecords: [...state.growthRecords, newRecord],
        }));

        return newRecord;
      },

      updateGrowthRecord: (id, updates) => {
        set((state) => ({
          growthRecords: state.growthRecords.map((r) => (r.id === id ? { ...r, ...updates } : r)),
        }));
      },

      deleteGrowthRecord: (id) => {
        set((state) => ({
          growthRecords: state.growthRecords.filter((r) => r.id !== id),
        }));
      },

      getGrowthRecordsByChild: (childId) => {
        return get()
          .growthRecords.filter((r) => r.childId === childId)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      },

      addMilestone: (milestoneData) => {
        const newMilestone: Milestone = {
          ...milestoneData,
          id: uuidv4(),
        };

        set((state) => ({
          milestones: [...state.milestones, newMilestone],
        }));

        return newMilestone;
      },

      updateMilestone: (id, updates) => {
        set((state) => ({
          milestones: state.milestones.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        }));
      },

      deleteMilestone: (id) => {
        set((state) => ({
          milestones: state.milestones.filter((m) => m.id !== id),
        }));
      },

      getMilestonesByChild: (childId) => {
        return get()
          .milestones.filter((m) => m.childId === childId)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      },

      getMilestonesByType: (childId, type) => {
        return get().milestones.find((m) => m.childId === childId && m.type === type);
      },

      getChild: (id) => {
        return get().children.find((c) => c.id === id);
      },

      getLatestGrowthRecord: (childId) => {
        const records = get().getGrowthRecordsByChild(childId);
        return records[0];
      },
    }),
    {
      name: 'memory-film-children',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useChildStore;
