import { jsonPlaceholderPostsApi, type JsonPlaceholderPostsApi } from './jsonPlaceholderPostsApi';
import { postImageFactory, type PostImageFactory } from './postImageFactory';
import type { PostDetails, PostListItem } from '../domain/postTypes';

export type PostsRepository = {
  getPosts: () => Promise<PostListItem[]>;
  getPostDetails: (id: number) => Promise<PostDetails>;
};

type PostsRepositoryDependencies = {
  api: JsonPlaceholderPostsApi;
  imageFactory: PostImageFactory;
};

export function createPostsRepository({
  api,
  imageFactory,
}: PostsRepositoryDependencies): PostsRepository {
  return {
    async getPosts() {
      const posts = await api.fetchPosts();

      if (!Array.isArray(posts)) {
        throw new Error('Invalid posts payload');
      }

      return posts.map((post) => ({
        ...post,
        image32: imageFactory.createListImageUri(),
      }));
    },
    async getPostDetails(id) {
      const post = await api.fetchPostDetails(id);

      if (post.id !== id) {
        throw new Error('Mismatched post details id');
      }

      return {
        ...post,
        image300: imageFactory.createDetailsImageUri(),
      };
    },
  };
}

export const postsRepository = createPostsRepository({
  api: jsonPlaceholderPostsApi,
  imageFactory: postImageFactory,
});
