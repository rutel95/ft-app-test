export type JsonPlaceholderPost = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type PostListItem = JsonPlaceholderPost & {
  image32: string;
};

export type PostDetails = JsonPlaceholderPost & {
  image300: string;
};

export type PostsCacheStatus = 'idle' | 'ready' | 'failed';

export type FavoritesById = Record<number, true>;
