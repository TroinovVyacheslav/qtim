<template>
  <div class="mt-32">
    <div v-if="pending">
      <h1 class="text-7xl">Loading...</h1>
    </div>
    <div v-else-if="error">
      <h1 class="text-7xl text-red-500">ERROR {{ error?.statusCode }}</h1>
      <h1 class="text-5xl text-red-500">{{ error?.data }}</h1>
    </div>
    <template v-else>
      <h1 class="text-7xl">{{ post.title }}</h1>
      <div class="mt-24">
        <PostImage
          :src="post.image"
          :alt="post.title"
          :width="800"
          container-class="aspect-video"
        />
      </div>
      <div class="mt-20">
        <div>About</div>
        <div class="mt-8 mb-20 text-4xl w-full md:w-8/12">
          {{ post.description }}
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
  import PostImage from '~/components/blog/PostImage.vue'

  const route = useRoute()
  const { fetchPost } = usePosts()

  const postId = computed(() => {
    const raw = route.params.id
    return typeof raw === 'string' ? raw : raw?.[0] ?? ''
  })

  const { data: post, pending, error } = await fetchPost(toValue(postId))

  useHead(() => ({
    title: post.value?.title ? `${post.value.title} — QTIM` : 'Статья — QTIM',
  }))
</script>
