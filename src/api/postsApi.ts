import type {PostDto} from '../types/post';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function parseJsonResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return (await response.json()) as T;
}

// JSONPlaceholder is served by json-server, which supports `_page`/`_limit`.
export async function fetchPosts(page: number, limit: number): Promise<PostDto[]> {
  const response = await fetch(`${BASE_URL}/posts?_page=${page}&_limit=${limit}`);
  return parseJsonResponse<PostDto[]>(response);
}

export async function fetchPostById(id: number): Promise<PostDto> {
  const response = await fetch(`${BASE_URL}/posts/${id}`);
  return parseJsonResponse<PostDto>(response);
}
