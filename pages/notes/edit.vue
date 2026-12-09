<script setup lang="ts">
// Access the current route to retrieve the note ID from the query string.
const route = useRoute()

// Initialize the API utility.
const { apiFetch } = useApi()

// Track errors, loading state, and form fields.
const error = ref('')
const loading = ref(false)
const form = reactive({
  title: '',
  body: '',
  file_path: '' as string,
  file: null as File | null,
  remove_file: false,
})

const id = computed(() => String(route.query.id || ''))

// Load the existing note.
const load = async () => {
  if (!id.value) return
  try {
    const n = await apiFetch<any>(`/notes/${id.value}`)
    if (n) {
      form.title = n.title
      form.body = n.body
      form.file_path = n.file_path || ''
    }
  } catch (e: any) {
    error.value = e?.data?.message || 'Note not found.'
  }
}

// Submit the update request.
const submit = async () => {
  loading.value = true
  error.value = ''
  const fd = new FormData()
  fd.append('title', form.title)
  fd.append('body', form.body)
  if (form.file) fd.append('file', form.file)
  if (form.remove_file) fd.append('remove_file', 'true')
  fd.append('_method', 'PUT')
  try {
    await apiFetch(`/notes/${id.value}`, { method: 'POST', body: fd })
    await navigateTo(`/notes/${id.value}`)
  } catch (e: any) {
    error.value = e?.data?.message || 'Update failed.'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <div class="flex justify-between items-center mb-4">
      <NuxtLink :to="`/notes/${id}`" class="link link-primary text-sm">&larr; Back</NuxtLink>
      <ThemeToggle />
    </div>
    <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h1 class="card-title text-2xl">Edit Note</h1>
        <form @submit.prevent="submit">
          <input v-model="form.title" class="input input-bordered w-full mb-3" required />
          <textarea v-model="form.body" class="textarea textarea-bordered w-full h-32 mb-3" required></textarea>

          <!-- Existing image preview, directly before the file input -->
          <img
            v-if="form.file_path && !form.remove_file"
            :src="`http://localhost:8000/storage/${form.file_path}`"
            alt="Current image"
            class="w-full max-w-md h-auto rounded-lg shadow mb-3 object-contain"
          />

          <input type="file" accept="image/*" class="file-input file-input-bordered w-full mb-3" @change="(e:any) => form.file = e.target.files[0]" />
          <label class="label cursor-pointer justify-start gap-2 mb-3">
            <input v-model="form.remove_file" type="checkbox" class="checkbox checkbox-error" />
            <span class="label-text">Remove current image</span>
          </label>
          <button class="btn btn-primary" type="submit" :disabled="loading">
            {{ loading ? 'Saving...' : 'Save' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>