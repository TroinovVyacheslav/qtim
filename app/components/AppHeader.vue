<template>
  <header
    class="sticky top-0 z-50 flex items-center justify-between px-10 py-9 text-xl bg-white shadow"
  >
    <NuxtLink to="/">
      <img src="~/assets/icons/logo.svg" alt="logotype" width="84" height="25" />
    </NuxtLink>
    <div class="hidden md:flex items-center gap-10">
      <nav class="flex items-center gap-14 text-black">
        <NuxtLink to="/works" class="hover:opacity-60">Works</NuxtLink>
        <NuxtLink to="/about" class="hover:opacity-60">About</NuxtLink>
      </nav>

      <div class="flex items-center gap-4">
        <button type="button" class="btn-lang">
          <img
            src="~/assets/icons/flags/united_kingdom.svg"
            alt="EN"
            class="w-5 h-5 rounded-full object-cover"
          />
        </button>

        <NuxtLink to="/contact" class="btn-cta"> Let's work </NuxtLink>
      </div>
    </div>

    <button
      type="button"
      class="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
      aria-label="Toggle menu"
      @click="menuOpen = !menuOpen"
    >
      <span
        class="block w-6 h-0.5 bg-black transition-all duration-300"
        :class="menuOpen ? 'rotate-45 translate-y-2' : ''"
      />
      <span
        class="block w-6 h-0.5 bg-black transition-all duration-300"
        :class="menuOpen ? 'opacity-0' : ''"
      />
      <span
        class="block w-6 h-0.5 bg-black transition-all duration-300"
        :class="menuOpen ? '-rotate-45 -translate-y-2' : ''"
      />
    </button>

    <Transition name="slide">
      <div
        v-if="menuOpen"
        class="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg px-10 py-6 flex flex-col gap-6"
      >
        <nav class="flex flex-col gap-5 text-black text-lg">
          <NuxtLink to="/works" class="hover:opacity-60" @click="menuOpen = false">Works</NuxtLink>
          <NuxtLink to="/about" class="hover:opacity-60" @click="menuOpen = false">About</NuxtLink>
        </nav>

        <div class="flex items-center gap-4">
          <button type="button" class="btn-lang">
            <img
              src="~/assets/icons/flags/united_kingdom.svg"
              alt="EN"
              class="w-5 h-5 rounded-full object-cover"
            />
          </button>

          <NuxtLink to="/contact" class="btn-cta" @click="menuOpen = false"> Let's work </NuxtLink>
        </div>
      </div>
    </Transition>
  </header>
</template>

<script setup lang="ts">
  const menuOpen = ref(false)
</script>

<style scoped>
  .slide-enter-active,
  .slide-leave-active {
    transition:
      opacity 0.25s ease,
      transform 0.25s ease;
  }
  .slide-enter-from,
  .slide-leave-to {
    opacity: 0;
    transform: translateY(-8px);
  }
</style>
