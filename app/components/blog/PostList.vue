<template>
  <div class="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    <PostCard v-for="(post, index) in posts" :key="post.id" :post="post" :featured="index === 0" />
  </div>
</template>

<script setup lang="ts">
  import type { Post } from '~/types/post'
  import PostCard from './PostCard.vue'
  defineProps<{ posts: Post[] }>()
</script>
