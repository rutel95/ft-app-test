import { create } from 'zustand';
import { createStore, type StoreApi } from 'zustand/vanilla';
import { persist } from 'zustand/middleware';
import { postsRepository, type PostsRepository } from '../data/postsRepository';
import type { FavoritesById, PostDetails, PostListItem, PostsCacheStatus } from '../domain/postTypes';
import { zustandAsyncStorage } from '../../../shared/storage/zustandAsyncStorage';

export type PostsState = {
  posts: PostListItem[];
  detailsById: Record<number, PostDetails>;
  favoritesById: FavoritesById;
  postsCacheStatus: PostsCacheStatus;
  hasHydrated: boolean;
  loadingPosts: boolean;
  loadingDetailsById: Record<number, boolean>;
  error: string | null;
  loadPostsOnce: () => Promise<void>;
  loadDetailsOnce: (id: number) => Promise<void>;
  toggleFavorite: (id: number) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
};

type PersistedPostsState = Pick<
  PostsState,
  'posts' | 'detailsById' | 'favoritesById' | 'postsCacheStatus'
>;

type InitialPostsState = Partial<PersistedPostsState>;

type RuntimePostsState = {
  hasHydrated?: boolean;
};

const baseState = (initialState: InitialPostsState = {}): PersistedPostsState => ({
  posts: initialState.posts ?? [],
  detailsById: initialState.detailsById ?? {},
  favoritesById: initialState.favoritesById ?? {},
  postsCacheStatus: initialState.postsCacheStatus ?? 'idle',
});

function createPostsState(
  repository: PostsRepository,
  initialState?: InitialPostsState,
  runtimeState: RuntimePostsState = {},
) {
  return (set: StoreApi<PostsState>['setState'], get: StoreApi<PostsState>['getState']): PostsState => ({
    ...baseState(initialState),
    hasHydrated: runtimeState.hasHydrated ?? true,
    loadingPosts: false,
    loadingDetailsById: {},
    error: null,
    async loadPostsOnce() {
      if (!get().hasHydrated || get().postsCacheStatus === 'ready' || get().loadingPosts) {
        return;
      }

      set({ loadingPosts: true, error: null });

      try {
        const posts = await repository.getPosts();
        set({
          posts,
          postsCacheStatus: 'ready',
          loadingPosts: false,
        });
      } catch (error) {
        set({
          postsCacheStatus: 'failed',
          loadingPosts: false,
          error: error instanceof Error ? error.message : 'Failed to load posts',
        });
      }
    },
    async loadDetailsOnce(id) {
      if (!get().hasHydrated || get().detailsById[id] || get().loadingDetailsById[id]) {
        return;
      }

      set((state) => ({
        loadingDetailsById: { ...state.loadingDetailsById, [id]: true },
        error: null,
      }));

      try {
        const details = await repository.getPostDetails(id);
        set((state) => ({
          detailsById: { ...state.detailsById, [id]: details },
          loadingDetailsById: { ...state.loadingDetailsById, [id]: false },
        }));
      } catch (error) {
        set((state) => ({
          loadingDetailsById: { ...state.loadingDetailsById, [id]: false },
          error: error instanceof Error ? error.message : 'Failed to load post details',
        }));
      }
    },
    toggleFavorite(id) {
      set((state) => {
        const favoritesById = { ...state.favoritesById };

        if (favoritesById[id]) {
          delete favoritesById[id];
        } else {
          favoritesById[id] = true;
        }

        return { favoritesById };
      });
    },
    setHasHydrated(hasHydrated) {
      set({ hasHydrated });
    },
  });
}

export function createPostsStore(
  repository: PostsRepository,
  initialState?: InitialPostsState,
  runtimeState?: RuntimePostsState,
): StoreApi<PostsState> {
  return createStore<PostsState>()(createPostsState(repository, initialState, runtimeState));
}

export const usePostsStore = create<PostsState>()(
  persist(createPostsState(postsRepository, undefined, { hasHydrated: false }), {
    name: 'posts-cache',
    storage: zustandAsyncStorage,
    partialize: (state): PersistedPostsState => ({
      posts: state.posts,
      detailsById: state.detailsById,
      favoritesById: state.favoritesById,
      postsCacheStatus: state.postsCacheStatus,
    }),
    onRehydrateStorage: (state) => () => {
      state.setHasHydrated(true);
    },
  }),
);
