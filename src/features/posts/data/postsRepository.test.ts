import { createPostsRepository } from './postsRepository';

const apiPost = {
  userId: 7,
  id: 11,
  title: 'A title',
  body: 'A body',
};

describe('postsRepository', () => {
  it('enriches every list item with a generated 32px image URI', async () => {
    const repository = createPostsRepository({
      api: {
        fetchPosts: jest.fn().mockResolvedValue([apiPost]),
        fetchPostDetails: jest.fn(),
      },
      imageFactory: {
        createListImageUri: jest.fn(() => 'https://img.test/32.png'),
        createDetailsImageUri: jest.fn(),
      },
    });

    await expect(repository.getPosts()).resolves.toEqual([
      {
        ...apiPost,
        image32: 'https://img.test/32.png',
      },
    ]);
  });

  it('enriches details with a generated 300px image URI', async () => {
    const repository = createPostsRepository({
      api: {
        fetchPosts: jest.fn(),
        fetchPostDetails: jest.fn().mockResolvedValue(apiPost),
      },
      imageFactory: {
        createListImageUri: jest.fn(),
        createDetailsImageUri: jest.fn(() => 'https://img.test/300.png'),
      },
    });

    await expect(repository.getPostDetails(11)).resolves.toEqual({
      ...apiPost,
      image300: 'https://img.test/300.png',
    });
  });

  it('rejects non-array list payloads', async () => {
    const repository = createPostsRepository({
      api: {
        fetchPosts: jest.fn().mockResolvedValue({ id: 1 }),
        fetchPostDetails: jest.fn(),
      },
      imageFactory: {
        createListImageUri: jest.fn(),
        createDetailsImageUri: jest.fn(),
      },
    });

    await expect(repository.getPosts()).rejects.toThrow('Invalid posts payload');
  });

  it('rejects detail payloads with a mismatched id', async () => {
    const repository = createPostsRepository({
      api: {
        fetchPosts: jest.fn(),
        fetchPostDetails: jest.fn().mockResolvedValue({ ...apiPost, id: 12 }),
      },
      imageFactory: {
        createListImageUri: jest.fn(),
        createDetailsImageUri: jest.fn(),
      },
    });

    await expect(repository.getPostDetails(11)).rejects.toThrow('Mismatched post details id');
  });
});
