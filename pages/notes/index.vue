
<script setup lang="ts">
// Initialize the API utility and retrieve the stored authentication token.
const { apiFetch, token } = useApi()

// Store the retrieved notes and the total number of matching records.
const notes = ref<any[]>([])
const total = ref(0)

// Track the search input, API errors, and loading state.
const search = ref('')
const error = ref('')
const loading = ref(false)

// Define the reactive form state for creating a new note.
// The file field is optional and accepts an uploaded image.
const form = reactive({
  title: '',
  body: '',
  file: null as File | null,
})

// Retrieve the authenticated user's notes from the API.
// Supports optional keyword searching through the query string.
const load = async () => {
  // Indicate that the notes are being retrieved.
  loading.value = true

  // Clear any previous error messages.
  error.value = ''

  try {
    // Build the search query when a keyword has been provided.
    const q = search.value
      ? `?q=${encodeURIComponent(search.value)}`
      : ''

    // Fetch the notes and total matching record count from the API.
    const res = await apiFetch<{ data: any; total: number }>(`/notes${q}`)

    // Update the notes collection and total count.
    notes.value = res.data.data
    total.value = res.total
  } catch (e: any) {
    // Display an error if the notes cannot be retrieved.
    error.value = e?.data?.message || 'Failed to load notes.'
  } finally {
    // Reset the loading state regardless of the request outcome.
    loading.value = false
  }
}

// Create a new note using the submitted form details.
const create = async () => {
  // Use FormData to support both text fields and image uploads.
  const fd = new FormData()

  // Append the note title and body.
  fd.append('title', form.title)
  fd.append('body', form.body)

  // Include the uploaded image if one has been selected.
  if (form.file) fd.append('file', form.file)

  try {
    // Send the new note to the backend API.
    await apiFetch('/notes', {
      method: 'POST',
      body: fd,
    })

    // Clear the form after successful creation.
    form.title = ''
    form.body = ''
    form.file = null

    // Refresh the notes listing to include the newly created note.
    await load()
  } catch (e: any) {
    // Display an error if note creation fails.
    error.value = e?.data?.message || 'Failed to create note.'
  }
}

// Log out the current user by clearing the stored API token.
const logout = async () => {
  // Remove the authentication token from the API utility's state.
  token.value = null

  // Redirect the user to the login page.
  await navigateTo('/login')
}

// Retrieve the user's notes when the component is mounted.
onMounted(load)
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">My Notes</h1>
      <div class="flex gap-2 items-center">
        <div class="badge badge-primary">Total: {{ total }}</div>
        <button class="btn btn-sm btn-ghost text-error" @click="logout">Logout</button>
      </div>
    </div>

    <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>

    <div class="join w-full mb-6">
      <input v-model="search" class="input input-bordered join-item w-full" placeholder="Search..." @keyup.enter="load" />
      <button class="btn btn-primary join-item" @click="load">Search</button>
    </div>

    <div class="card bg-base-100 shadow-xl mb-8">
      <div class="card-body">
        <h2 class="card-title">New Note</h2>
        <form @submit.prevent="create">
          <input v-model="form.title" class="input input-bordered w-full mb-3" placeholder="Title" required />
          <textarea v-model="form.body" class="textarea textarea-bordered w-full h-32 mb-3" placeholder="Body" required></textarea>
          <input type="file" accept="image/*" class="file-input file-input-bordered w-full mb-3" @change="(e:any) => form.file = e.target.files[0]" />
          <button class="btn btn-primary" type="submit">Create</button>
        </form>
      </div>
    </div>

    <div v-if="loading" class="text-center py-8">Loading...</div>
    <div v-else-if="notes.length === 0" class="text-center py-8 text-base-content/60">No notes.</div>
    <div v-else class="grid gap-4">
      <NuxtLink v-for="n in notes" :key="n.id" :to="`/notes/${n.id}`" class="card bg-base-100 shadow hover:shadow-lg">
        <div class="card-body">
          <h3 class="card-title">{{ n.title }}</h3>
          <p class="line-clamp-2 text-base-content/70">{{ n.body }}</p>
          <span v-if="n.file_path" class="text-xs text-primary">📎 Has image</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>