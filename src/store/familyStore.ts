// MemoryFilm - 家族共有の状態管理
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';
import {
  FamilyMember,
  FamilyRelationship,
  FamilyPermissions,
  SharedVideo,
  VideoComment,
} from '@/types';

interface FamilyState {
  // 家族メンバー一覧
  members: FamilyMember[];

  // 共有済み動画
  sharedVideos: SharedVideo[];

  // メンバー管理
  addMember: (member: Omit<FamilyMember, 'id'>) => FamilyMember;
  updateMember: (id: string, updates: Partial<FamilyMember>) => void;
  removeMember: (id: string) => void;
  updateMemberPermissions: (id: string, permissions: Partial<FamilyPermissions>) => void;
  acceptInvite: (id: string) => void;

  // 動画共有
  shareVideo: (videoId: string, memberIds: string[], expiresAt?: Date) => SharedVideo;
  unshareVideo: (videoId: string, memberId: string) => void;
  getSharedVideosByMember: (memberId: string) => SharedVideo[];

  // コメント
  addComment: (videoId: string, memberId: string, text: string, emoji?: string) => void;
  deleteComment: (videoId: string, commentId: string) => void;

  // 共有リンク
  generateShareLink: (videoId: string) => string;
  incrementViewCount: (videoId: string) => void;

  // ヘルパー
  getMember: (id: string) => FamilyMember | undefined;
  getMembersByRelationship: (relationship: FamilyRelationship) => FamilyMember[];
}

const DEFAULT_PERMISSIONS: FamilyPermissions = {
  canView: true,
  canDownload: false,
  canComment: true,
  canAddMedia: false,
};

const RELATIONSHIP_PERMISSIONS: Record<FamilyRelationship, FamilyPermissions> = {
  parent: {
    canView: true,
    canDownload: true,
    canComment: true,
    canAddMedia: true,
  },
  grandparent: {
    canView: true,
    canDownload: true,
    canComment: true,
    canAddMedia: false,
  },
  aunt_uncle: {
    canView: true,
    canDownload: false,
    canComment: true,
    canAddMedia: false,
  },
  sibling: {
    canView: true,
    canDownload: true,
    canComment: true,
    canAddMedia: true,
  },
  other: DEFAULT_PERMISSIONS,
};

export const useFamilyStore = create<FamilyState>()(
  persist(
    (set, get) => ({
      members: [],
      sharedVideos: [],

      addMember: (memberData) => {
        const defaultPermissions = RELATIONSHIP_PERMISSIONS[memberData.relationship];
        const newMember: FamilyMember = {
          ...memberData,
          id: uuidv4(),
          permissions: memberData.permissions || defaultPermissions,
        };

        set((state) => ({
          members: [...state.members, newMember],
        }));

        return newMember;
      },

      updateMember: (id, updates) => {
        set((state) => ({
          members: state.members.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        }));
      },

      removeMember: (id) => {
        set((state) => ({
          members: state.members.filter((m) => m.id !== id),
          sharedVideos: state.sharedVideos.map((sv) => ({
            ...sv,
            sharedWith: sv.sharedWith.filter((mId) => mId !== id),
            comments: sv.comments.filter((c) => c.memberId !== id),
          })),
        }));
      },

      updateMemberPermissions: (id, permissions) => {
        set((state) => ({
          members: state.members.map((m) =>
            m.id === id ? { ...m, permissions: { ...m.permissions, ...permissions } } : m
          ),
        }));
      },

      acceptInvite: (id) => {
        set((state) => ({
          members: state.members.map((m) =>
            m.id === id ? { ...m, inviteStatus: 'accepted' } : m
          ),
        }));
      },

      shareVideo: (videoId, memberIds, expiresAt) => {
        const existing = get().sharedVideos.find((sv) => sv.videoId === videoId);

        if (existing) {
          // 既存の共有に追加
          const newSharedWith = [...new Set([...existing.sharedWith, ...memberIds])];
          set((state) => ({
            sharedVideos: state.sharedVideos.map((sv) =>
              sv.videoId === videoId
                ? { ...sv, sharedWith: newSharedWith, expiresAt }
                : sv
            ),
          }));
          return { ...existing, sharedWith: newSharedWith, expiresAt };
        }

        // 新規共有
        const newShared: SharedVideo = {
          videoId,
          sharedWith: memberIds,
          sharedAt: new Date(),
          expiresAt,
          viewCount: 0,
          comments: [],
        };

        set((state) => ({
          sharedVideos: [...state.sharedVideos, newShared],
        }));

        return newShared;
      },

      unshareVideo: (videoId, memberId) => {
        set((state) => ({
          sharedVideos: state.sharedVideos.map((sv) =>
            sv.videoId === videoId
              ? { ...sv, sharedWith: sv.sharedWith.filter((id) => id !== memberId) }
              : sv
          ),
        }));
      },

      getSharedVideosByMember: (memberId) => {
        return get().sharedVideos.filter((sv) => sv.sharedWith.includes(memberId));
      },

      addComment: (videoId, memberId, text, emoji) => {
        const newComment: VideoComment = {
          id: uuidv4(),
          memberId,
          text,
          emoji,
          createdAt: new Date(),
        };

        set((state) => ({
          sharedVideos: state.sharedVideos.map((sv) =>
            sv.videoId === videoId
              ? { ...sv, comments: [...sv.comments, newComment] }
              : sv
          ),
        }));
      },

      deleteComment: (videoId, commentId) => {
        set((state) => ({
          sharedVideos: state.sharedVideos.map((sv) =>
            sv.videoId === videoId
              ? { ...sv, comments: sv.comments.filter((c) => c.id !== commentId) }
              : sv
          ),
        }));
      },

      generateShareLink: (videoId) => {
        // 実際にはバックエンドでリンクを生成
        const shareId = uuidv4().slice(0, 8);
        const shareLink = `https://memoryfilm.app/share/${shareId}`;

        set((state) => ({
          sharedVideos: state.sharedVideos.map((sv) =>
            sv.videoId === videoId ? { ...sv, shareLink } : sv
          ),
        }));

        return shareLink;
      },

      incrementViewCount: (videoId) => {
        set((state) => ({
          sharedVideos: state.sharedVideos.map((sv) =>
            sv.videoId === videoId ? { ...sv, viewCount: sv.viewCount + 1 } : sv
          ),
        }));
      },

      getMember: (id) => {
        return get().members.find((m) => m.id === id);
      },

      getMembersByRelationship: (relationship) => {
        return get().members.filter((m) => m.relationship === relationship);
      },
    }),
    {
      name: 'memory-film-family',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

// 関係性の表示名
export const RELATIONSHIP_NAMES: Record<FamilyRelationship, string> = {
  parent: 'パパ・ママ',
  grandparent: 'おじいちゃん・おばあちゃん',
  aunt_uncle: 'おじさん・おばさん',
  sibling: '兄弟・姉妹',
  other: 'その他',
};

export default useFamilyStore;
