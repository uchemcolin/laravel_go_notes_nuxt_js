<script setup lang="ts">
// Access the current route to retrieve the note ID from the query parameters.
const route = useRoute()

// Initialize the API utility for communicating with the backend.
const { apiFetch } = useApi()

// Track API errors and form submission state.
const error = ref('')
const loading = ref(false)

// Define the reactive form state for editing a note.
// Includes the existing image path, an optional replacement file,
// and a flag indicating whether the current image should be removed.
const form = reactive({
  title: '',
  body: '',
  file_path: '' as string,
  file: null as File | null,
  remove_file: false,
})

// Extract the note ID from the URL query parameters.
// Convert it to a string and use an empty string when it is unavailable.
const id = computed(() => String(route.query.id || ''))

// Retrieve the existing note from the API and populate the form fields.
const load = async () => {
  // Stop if no note ID was provided in the URL.
  if (!id.value) return

  try {
    // Fetch the note details using its ID.
    const n = await apiFetch<any>(`/notes/${id.value}`)

    // Populate the form with the existing note information.
    if (n) {
      form.title = n.title
      form.body = n.body
      form.file_path = n.file_path || ''
    }
  } catch (e: any) {
    // Display an error if the note cannot be retrieved.
    error.value = e?.data?.message || 'Note not found.'
  }
}

// Submit the updated note details to the backend API.
const submit = async () => {
  // Indicate that the form submission is in progress.
  loading.value = true

  // Clear any previous error messages.
  error.value = ''

  // Use FormData to support text fields and image uploads.
  const fd = new FormData()

  // Append the updated note title and body.
  fd.append('title', form.title)
  fd.append('body', form.body)

  // Include a replacement image if the user selected one.
  if (form.file) fd.append('file', form.file)

  // Include the image removal flag when requested.
  if (form.remove_file) fd.append('remove_file', 'true')

  // Spoof the HTTP PUT method because the multipart request
  // is submitted using POST.
  fd.append('_method', 'PUT')

  try {
    // Send the updated note details to the backend.
    await apiFetch(`/notes/${id.value}`, {
      method: 'POST',
      body: fd,
    })

    // Navigate to the updated note's details page after success.
    await navigateTo(`/notes/${id.value}`)
  } catch (e: any) {
    // Display an error if the update request fails.
    error.value = e?.data?.message || 'Update failed.'
  } finally {
    // Reset the loading state regardless of the request outcome.
    loading.value = false
  }
}

// Load the existing note when the component is mounted.
onMounted(load)
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <NuxtLink :to="`/notes/${id}`" class="link link-primary text-sm mb-4 inline-block">&larr; Back</NuxtLink>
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

          <input
            type="file"
            accept="image/*"
            class="file-input file-input-bordered w-full mb-3"
            @change="(e:any) => form.file = e.target.files[0]"
          />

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