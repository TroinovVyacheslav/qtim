<template>
  <footer class="bg-lavender relative overflow-hidden">
    <div class="container flex min-h-full flex-col justify-between">
      <div class="tracking-wide mt-36">Is there a project?</div>
      <div class="flex flex-col lg:flex-row justify-between items-start mt-14 flex-1">
        <div class="max-w-2xl">
          <h1 class="text-[clamp(4rem,10vw,8rem)] font-light leading-[0.75] tracking-tight">
            <span class="block border-b border-black/30 pb-2">Let's work</span>
            <span class="block mt-2"
              ><span class="inline-block pb-2 border-b border-black/30">to</span><span>g</span>
              <span class="inline-block pb-2 border-b border-black/30">ether</span></span
            >
          </h1>
        </div>

        <div class="mt-12 lg:mt-0 lg:pt-4 space-y-8 text-sm flex-grow flex flex-col items-center">
          <div class="space-y-1">
            <p class="text-xs uppercase tracking-widest mb-3">For all questions</p>
            <p class="text-base">+7 (920) 278—00—68</p>
            <p class="text-base">qtim@agency.com</p>
          </div>

          <div class="space-y-2">
            <p class="text-xs uppercase tracking-widest mb-3">Office in Russia</p>
            <p class="text-base leading-snug">139 Ruben Station Lake<br />Drew, NM 52678</p>
            <button type="button" class="map-pin-btn" aria-label="Get directions">
              <img src="~/assets/icons/address.svg" alt="address image" />
            </button>
          </div>

          <div class="space-y-2">
            <p class="text-xs uppercase tracking-widest mb-3">Office in Dubai</p>
            <p class="text-base leading-snug">139 Ruben Station Lake<br />Drew, NM 52678</p>
            <button type="button" class="map-pin-btn" aria-label="Get directions">
              <img src="~/assets/icons/address.svg" alt="address image" />
            </button>
          </div>
        </div>
      </div>

      <div class="flex items-end justify-between mt-16 relative z-10 flex-wrap">
        <nav class="flex gap-6 text-sm pb-8">
          <a href="#" class="footer-link">Facebook</a>
          <a href="#" class="footer-link">Instagram</a>
          <a href="#" class="footer-link">Telegram</a>
        </nav>

        <div
          class="lg:flex hidden left-1/2 translate-y-1/3 mt-16 -bottom-16 w-[240px] h-[200px] bg-black rounded-t-full items-center justify-center text-center"
        >
          <span class="text-white text-2xl font-light tracking-wide -mt-6">Go</span>
        </div>

        <nav class="flex gap-6 text-sm pb-8">
          <a href="#" class="footer-link">Behance</a>
          <a href="#" class="footer-link">Linkedn</a>
          <a href="#" class="footer-link">Privacy Policy</a>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts"></script>
