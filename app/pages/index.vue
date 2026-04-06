<template>
  <div class="mt-32">
    <h1 class="text-7xl">Articles</h1>
    <div v-if="pending">
      <span>Loading...</span>
    </div>

    <div v-else-if="error" class="error-state">Ошибка загрузки. Попробуйте позже.</div>

    <template v-else>
      <div v-if="currentPage !== 1" class="mt-12 mb-36">
        <Pagination v-model="currentPage" :total-pages="totalPages" />
      </div>

      <div class="mt-12">
        <PostList :posts="paginatedPosts" />
      </div>
      <div class="mt-12 mb-36">
        <Pagination v-model="currentPage" :total-pages="totalPages" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import PostList from '~/components/blog/PostList.vue'
  import Pagination from '~/components/BasePagination.vue'
  const PER_PAGE = 8
  const route = useRoute()
  const router = useRouter()
  const { fetchPosts } = usePosts()

  const { data: posts, pending, error } = await fetchPosts()
  const currentPage = computed({
    get: () => Number(route.query.page) || 1,
    set: (page) => router.push({ query: { ...route.query, page } }),
  })
  const totalPages = computed(() => Math.ceil((posts.value?.length ?? 0) / PER_PAGE))

  const paginatedPosts = computed(() => {
    const start = (currentPage.value - 1) * PER_PAGE
    return posts.value?.slice(start, start + PER_PAGE) ?? []
  })

  useHead({
    title: 'Блог — QTIM',
  })
</script>
