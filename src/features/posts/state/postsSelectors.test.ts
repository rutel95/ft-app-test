import { selectFavoriteFirstPosts } from './postsSelectors';
import type { PostListItem } from '../domain/postTypes';

const posts: PostListItem[] = [
  { id: 1, userId: 1, title: 'One', body: 'Body one', image32: 'one.png' },
  { id: 2, userId: 1, title: 'Two', body: 'Body two', image32: 'two.png' },
  { id: 3, userId: 1, title: 'Three', body: 'Body three', image32: 'three.png' },
];

describe('postsSelectors', () => {
  it('returns favorite posts before non-favorite posts', () => {
    const sorted = selectFavoriteFirstPosts(posts, { 3: true });

    expect(sorted.map((post) => post.id)).toEqual([3, 1, 2]);
  });

  it('does not mutate the cached posts order', () => {
    const originalOrder = posts.map((post) => post.id);

    selectFavoriteFirstPosts(posts, { 2: true });

    expect(posts.map((post) => post.id)).toEqual(originalOrder);
  });
});
