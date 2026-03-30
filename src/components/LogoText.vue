<script setup>
defineProps({
  color: {
    type: String,
    default: 'white'
  }
})
</script>

<template>
  <div class="logo-text flex flex-col items-center">
    <!-- Windows XP Flag Logo -->
    <svg viewBox="0 0 100 100" class="md:w-24 md:h-24 w-16 h-16 mb-2" xmlns="http://www.w3.org/2000/svg">
      <!-- Red/Orange pane (top-left) -->
      <path d="M8 18 Q10 6 28 4 L28 42 Q10 42 8 42 Z" fill="#FF6D00" />
      <path d="M8 18 Q10 6 28 4 L28 42 Q10 42 8 42 Z" fill="url(#redShine)" />
      <!-- Green/Yellow pane (top-right) -->
      <path d="M32 3 Q50 -2 68 0 L68 42 L32 42 Z" fill="#91C300" />
      <path d="M32 3 Q50 -2 68 0 L68 42 L32 42 Z" fill="url(#greenShine)" />
      <!-- Blue pane (bottom-left) -->
      <path d="M8 46 L28 46 L28 84 Q10 82 8 70 Z" fill="#00AAEE" />
      <path d="M8 46 L28 46 L28 84 Q10 82 8 70 Z" fill="url(#blueShine)" />
      <!-- Yellow pane (bottom-right) -->
      <path d="M32 46 L68 46 L68 88 Q50 92 32 86 Z" fill="#FFB900" />
      <path d="M32 46 L68 46 L68 88 Q50 92 32 86 Z" fill="url(#yellowShine)" />
      <defs>
        <linearGradient id="redShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0.3" />
          <stop offset="50%" stop-color="white" stop-opacity="0" />
          <stop offset="100%" stop-color="black" stop-opacity="0.1" />
        </linearGradient>
        <linearGradient id="greenShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0.25" />
          <stop offset="50%" stop-color="white" stop-opacity="0" />
          <stop offset="100%" stop-color="black" stop-opacity="0.1" />
        </linearGradient>
        <linearGradient id="blueShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0.3" />
          <stop offset="50%" stop-color="white" stop-opacity="0" />
          <stop offset="100%" stop-color="black" stop-opacity="0.1" />
        </linearGradient>
        <linearGradient id="yellowShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="white" stop-opacity="0.25" />
          <stop offset="50%" stop-color="white" stop-opacity="0" />
          <stop offset="100%" stop-color="black" stop-opacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
    <!-- Text -->
    <div class="flex items-baseline gap-0.5">
      <span class="font-helvetica font-bold tracking-tight md:text-5xl text-3xl" :style="{ color: color }">
        Mujtaba
      </span>
      <span class="font-helvetica font-bold md:text-2xl text-lg" style="color: #e85d00; vertical-align: super; margin-top: -0.5em;">
        XP
      </span>
    </div>
  </div>
</template>
