<script setup lang="ts">
  const { init } = useTheme()
  onMounted(init)
</script>

<template>
  <div class="min-h-screen bg-base-200">
    <NuxtPage />
  </div>
</template>