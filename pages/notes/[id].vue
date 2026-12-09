<script setup lang="ts">
// Access the current route to retrieve the note ID from the URL.
const route = useRoute()

// Initialize the API utility for communicating with the backend.
const { apiFetch } = useApi()

// Store the retrieved note and any errors returned by the API.
const note = ref<any>(null)
const error = ref('')

// Retrieve a single note using its ID from the current route.
const load = async () => {
  try {
    note.value = await apiFetch(`/notes/${route.params.id}`)
  } catch (e: any) {
    error.value = e?.data?.message || 'Note not found.'
  }
}

// Delete the current note after obtaining user confirmation.
const destroy = async () => {
  if (!confirm('Delete this note?')) return
  try {
    await apiFetch(`/notes/${route.params.id}`, { method: 'DELETE' })
    await navigateTo('/notes')
  } catch (e: any) {
    error.value = e?.data?.message || 'Delete failed.'
  }
}

onMounted(load)
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <div class="flex justify-between items-center mb-4">
      <NuxtLink to="/notes" class="link link-primary text-sm">&larr; Back</NuxtLink>
      <ThemeToggle />
    </div>
    <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
    <div v-if="note" class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h1 class="card-title text-2xl">{{ note.title }}</h1>
        <p class="whitespace-pre-wrap text-base-content/70 mt-4">{{ note.body }}</p>
        <div class="divider"></div>
        <img v-if="note.file_path" :src="`http://localhost:8000/storage/${note.file_path}`" class="w-full max-w-md h-auto rounded-lg shadow object-contain" />
        <div class="flex gap-2 mt-4">
          <NuxtLink :to="`/notes/edit?id=${note.id}`" class="btn btn-sm btn-outline">
            Edit
          </NuxtLink>
          <button class="btn btn-error btn-sm" @click="destroy">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>