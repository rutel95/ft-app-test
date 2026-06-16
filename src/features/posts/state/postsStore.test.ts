import { createPostsStore } from './postsStore';
import type { PostsRepository } from '../data/postsRepository';

const listItem = {
  id: 1,
  userId: 2,
  title: 'Cached post',
  body: 'Body',
  image32: 'image-32.png',
};

const details = {
  id: 1,
  userId: 2,
  title: 'Details post',
  body: 'Details body',
  image300: 'image-300.png',
};

const createRepository = (): jest.Mocked<PostsRepository> => ({
  getPosts: jest.fn().mockResolvedValue([listItem]),
  getPostDetails: jest.fn().mockResolvedValue(details),
});

describe('postsStore', () => {
  it('does not load posts before persisted state has hydrated', async () => {
    const repository = createRepository();
    const store = createPostsStore(repository, undefined, { hasHydrated: false });

    await store.getState().loadPostsOnce();

    expect(repository.getPosts).not.toHaveBeenCalled();
  });

  it('loads posts after hydration is marked complete', async () => {
    const repository = createRepository();
    const store = createPostsStore(repository, undefined, { hasHydrated: false });

    store.getState().setHasHydrated(true);
    await store.getState().loadPostsOnce();

    expect(repository.getPosts).toHaveBeenCalledTimes(1);
  });

  it('loads posts once when the list cache is not ready', async () => {
    const repository = createRepository();
    const store = createPostsStore(repository);

    await store.getState().loadPostsOnce();

    expect(repository.getPosts).toHaveBeenCalledTimes(1);
    expect(store.getState().posts).toEqual([listItem]);
    expect(store.getState().postsCacheStatus).toBe('ready');
  });

  it('does not reload posts when the list cache is ready', async () => {
    const repository = createRepository();
    const store = createPostsStore(repository, {
      posts: [listItem],
      postsCacheStatus: 'ready',
    });

    await store.getState().loadPostsOnce();

    expect(repository.getPosts).not.toHaveBeenCalled();
  });

  it('loads details only while the requested id is missing', async () => {
    const repository = createRepository();
    const store = createPostsStore(repository);

    await store.getState().loadDetailsOnce(1);
    await store.getState().loadDetailsOnce(1);

    expect(repository.getPostDetails).toHaveBeenCalledTimes(1);
    expect(repository.getPostDetails).toHaveBeenCalledWith(1);
    expect(store.getState().detailsById[1]).toEqual(details);
  });

  it('does not load details before persisted state has hydrated', async () => {
    const repository = createRepository();
    const store = createPostsStore(repository, undefined, { hasHydrated: false });

    await store.getState().loadDetailsOnce(1);

    expect(repository.getPostDetails).not.toHaveBeenCalled();
  });

  it('toggles favorite ids on and off without fetching data', () => {
    const repository = createRepository();
    const store = createPostsStore(repository);

    store.getState().toggleFavorite(1);
    expect(store.getState().favoritesById).toEqual({ 1: true });

    store.getState().toggleFavorite(1);
    expect(store.getState().favoritesById).toEqual({});
    expect(repository.getPosts).not.toHaveBeenCalled();
    expect(repository.getPostDetails).not.toHaveBeenCalled();
  });
});
