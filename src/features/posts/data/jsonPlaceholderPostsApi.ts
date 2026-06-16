import { getJson } from '../../../shared/api/httpClient';
import type { JsonPlaceholderPost } from '../domain/postTypes';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export type JsonPlaceholderPostsApi = {
  fetchPosts: () => Promise<JsonPlaceholderPost[]>;
  fetchPostDetails: (id: number) => Promise<JsonPlaceholderPost>;
};

export const jsonPlaceholderPostsApi: JsonPlaceholderPostsApi = {
  fetchPosts: () => getJson<JsonPlaceholderPost[]>(`${BASE_URL}/posts`),
  fetchPostDetails: (id) => getJson<JsonPlaceholderPost>(`${BASE_URL}/posts/${id}`),
};
