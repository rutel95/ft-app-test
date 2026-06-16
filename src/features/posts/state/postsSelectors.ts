import type { FavoritesById, PostListItem } from '../domain/postTypes';

export function selectFavoriteFirstPosts(
  posts: PostListItem[],
  favoritesById: FavoritesById,
): PostListItem[] {
  return [...posts].sort((left, right) => {
    const leftFavorite = favoritesById[left.id] ? 1 : 0;
    const rightFavorite = favoritesById[right.id] ? 1 : 0;

    return rightFavorite - leftFavorite;
  });
}
