import type { Post } from '~/types/post'

export const usePosts = () => {
  const config = useRuntimeConfig()
  const BASE = config.public.apiBase

  const fetchPosts = () => useFetch<Post[]>(`${BASE}/posts`, { key: 'posts', default: () => [] })

  const fetchPost = (id: string) => useFetch<Post>(`${BASE}/posts/${id}`, { key: `post-${id}` })

  return { fetchPosts, fetchPost }
}
