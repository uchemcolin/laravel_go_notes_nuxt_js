<script setup lang="ts">
const route = useRoute()
const { apiFetch } = useApi()
const note = ref<any>(null)
const error = ref('')

const load = async () => {
  try {
    note.value = await apiFetch(`/notes/${route.params.id}`)
  } catch (e: any) {
    error.value = e?.data?.message || 'Note not found.'
  }
}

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
    <NuxtLink to="/notes" class="link link-primary text-sm mb-4 inline-block">&larr; Back</NuxtLink>
    <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
    <div v-if="note" class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h1 class="card-title text-2xl">{{ note.title }}</h1>
        <p class="whitespace-pre-wrap text-base-content/70 mt-4">{{ note.body }}</p>
        <div class="divider"></div>
        <img v-if="note.file_path" :src="`http://localhost:8000/storage/${note.file_path}`" class="w-full max-w-md h-auto rounded-lg shadow object-contain" />
        <div class="flex gap-2 mt-4">
          <!-- Edit button: navigates to the edit page -->
          <NuxtLink :to="`/notes/edit?id=${note.id}`" class="btn btn-sm btn-outline">
            Edit
          </NuxtLink>
          <button class="btn btn-error btn-sm" @click="destroy">Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>