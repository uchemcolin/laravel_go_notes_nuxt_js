<script setup lang="ts">
// Access the current route to retrieve the note ID from the URL.
const route = useRoute()

// Initialize the API utility for communicating with the backend.
const { apiFetch } = useApi()

// Track API errors and form submission state.
const error = ref('')
const loading = ref(false)

// Define the reactive form state for editing a note.
// The file field is optional, and remove_file controls attachment removal.
const form = reactive({
  title: '',
  body: '',
  file: null as File | null,
  remove_file: false,
})

// Retrieve the existing note from the API and populate the form fields.
const load = async () => {
  try {
    // Fetch the note using its ID from the current route.
    const n = await apiFetch<any>(`/notes/${route.params.id}`)

    // Populate the form with the existing note details.
    form.title = n.title
    form.body = n.body
  } catch (e: any) {
    // Display an appropriate error if the note cannot be retrieved.
    error.value = e?.data?.message || 'Note not found.'
  }
}

// Submit the updated note details to the API.
const submit = async () => {
  // Indicate that the form submission is in progress.
  loading.value = true

  // Clear any previous error messages.
  error.value = ''

  // Use FormData to support both text fields and file uploads.
  const fd = new FormData()

  // Append the updated note title and body.
  fd.append('title', form.title)
  fd.append('body', form.body)

  // Include a replacement image when one has been selected.
  if (form.file) fd.append('file', form.file)

  // Include the attachment removal flag when requested.
  if (form.remove_file) fd.append('remove_file', 'true')

  // Spoof the HTTP PUT method because multipart form submissions
  // are being sent using POST.
  fd.append('_method', 'PUT')

  try {
    // Submit the updated note to the backend API.
    await apiFetch(`/notes/${route.params.id}`, {
      method: 'POST',
      body: fd,
    })

    // Navigate to the updated note's details page after success.
    await navigateTo(`/notes/${route.params.id}`)
  } catch (e: any) {
    // Display the API error or a fallback message if the update fails.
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
    <NuxtLink :to="`/notes/${route.params.id}`" class="link link-primary text-sm mb-4 inline-block">&larr; Back</NuxtLink>
    <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h1 class="card-title text-2xl">Edit Note</h1>
        <form @submit.prevent="submit">
          <input v-model="form.title" class="input input-bordered w-full mb-3" required />
          <textarea v-model="form.body" class="textarea textarea-bordered w-full h-32 mb-3" required></textarea>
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