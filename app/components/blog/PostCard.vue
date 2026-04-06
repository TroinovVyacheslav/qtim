<template>
  <NuxtLink
    :to="`/blog/${post.id}`"
    class="group overflow-hidden bg-white hover:-translate-y-5 transition-all duration-200"
  >
    <PostImage :src="post.image" :alt="post.title" />

    <div class="flex flex-col gap-2 p-4 flex-1">
      <p class="text-xl text-gray-500 line-clamp-3 flex-1 m-0 leading-[150%]">
        {{ post.preview }}
      </p>
      <span
        class="text-xl text-purple mt-auto translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200"
      >
        Read more
      </span>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
  import type { Post } from '~/types/post'
  import PostImage from './PostImage.vue'

  defineProps<{ post: Post }>()
</script>
