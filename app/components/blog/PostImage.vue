<template>
  <div class="relative overflow-hidden bg-gray-100" :class="containerClass">
    <NuxtImg
      v-if="src && !imageError"
      v-slot="{ isLoaded, imgAttrs }"
      :width="width"
      :src="src"
      :custom="true"
      @error="imageError = true"
    >
      <img
        v-bind="imgAttrs"
        :alt="alt"
        loading="lazy"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div v-if="!isLoaded" class="absolute inset-0 bg-gray-200 animate-pulse" />
    </NuxtImg>
    <img
      v-else
      :width="width"
      :height="width"
      src="~/assets/images/no_photo.png"
      alt="нет изображения"
      loading="lazy"
      class="w-full h-full object-cover opacity-40"
    />
  </div>
</template>

<script setup lang="ts">
  withDefaults(
    defineProps<{
      src?: string
      alt?: string
      width?: number
      containerClass?: string
    }>(),
    {
      alt: '',
      width: 280,
      containerClass: 'aspect-square',
    }
  )

  const imageError = ref(false)
</script>
