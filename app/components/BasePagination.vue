<template>
  <div class="flex items-center gap-1.5">
    <button
      type="button"
      :class="[
        arrowBtnBase,
        modelValue === 1 ? 'pointer-events-none cursor-default opacity-0' : 'hover:bg-gray-200',
      ]"
      aria-label="Предыдущая страница"
      @click="setPage(modelValue - 1)"
    >
      <div class="flex items-center justify-center rotate-180">
        <img src="~/assets/icons/arrow_right.svg" alt="arrow left" />
      </div>
    </button>
    <span v-if="visiblePages[0] > 1" class="text-gray-400 ml-2.5">…</span>
    <button
      v-for="p in visiblePages"
      :key="p"
      type="button"
      :class="[
        pageBtnBase,
        p === modelValue ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
      ]"
      :aria-current="p === modelValue ? 'page' : undefined"
      :aria-label="`Страница ${p}`"
      @click="setPage(p)"
    >
      {{ p }}
    </button>

    <span v-if="visiblePages[visiblePages.length - 1] < totalPages" class="text-gray-400 mr-2.5"
      >…</span
    >

    <button
      type="button"
      :class="[
        arrowBtnBase,
        modelValue === totalPages
          ? 'pointer-events-none cursor-default opacity-0'
          : 'hover:bg-gray-200',
      ]"
      aria-label="Следующая страница"
      @click="setPage(modelValue + 1)"
    >
      <div class="flex items-center justify-center">
        <img src="~/assets/icons/arrow_right.svg" alt="arrow right" />
      </div>
    </button>
  </div>
</template>

<script setup lang="ts">
  const props = defineProps<{
    modelValue: number
    totalPages: number
  }>()
  const emit = defineEmits<{ 'update:modelValue': [page: number] }>()

  const arrowBtnBase = 'h-10 w-10 rounded-xl border-2 border-gray/10'
  const pageBtnBase = 'h-10 w-10 rounded-xl text-base font-medium transition-colors'

  const visiblePages = computed(() => {
    let start = Math.max(1, props.modelValue - 2)
    let end = start + 4

    if (end > props.totalPages) {
      end = props.totalPages
      start = Math.max(1, end - 4)
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i)
  })

  function setPage(page: number) {
    if (page < 1 || page > props.totalPages) return
    emit('update:modelValue', page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
</script>
