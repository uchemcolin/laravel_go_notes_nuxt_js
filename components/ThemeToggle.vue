<script setup lang="ts">
// Shared theme toggle button.
// Reads and flips the current DaisyUI theme via useTheme.
const { theme, toggle } = useTheme()
</script>

<template>
  <button class="btn btn-sm btn-ghost" @click="toggle" aria-label="Toggle theme">
    <span v-if="theme !== 'dark'">🌙</span>
    <span v-else>☀️</span>
  </button>
</template>