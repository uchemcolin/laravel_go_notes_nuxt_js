<script setup lang="ts">
// Initialize the API utility for communicating with the backend.
const { apiFetch } = useApi()

// Track registration errors and form submission state.
const error = ref('')
const loading = ref(false)

// Define the reactive form state for registering a new user.
const form = reactive({
  name: '',
  email: '',
  password: '',
})

// Submit the registration form to create a new user account.
const submit = async () => {
  // Clear any previous registration errors.
  error.value = ''

  // Indicate that the registration request is being processed.
  loading.value = true

  try {
    // Send the user's registration details to the backend API.
    await apiFetch('/register', {
      method: 'POST',
      body: form,
    })

    // Redirect the newly registered user to the login page.
    await navigateTo('/login')
  } catch (e: any) {
    // Display the API error or a fallback registration message.
    error.value = e?.data?.message || 'Registration failed.'
  } finally {
    // Reset the loading state regardless of the request outcome.
    loading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen p-6">
    <div class="card w-full max-w-md bg-base-100 shadow-xl">
      <div class="card-body">
        <h1 class="card-title text-2xl mb-4">Create Account</h1>
        <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
        <form @submit.prevent="submit">
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">Name</span></label>
            <input v-model="form.name" type="text" class="input input-bordered w-full" required />
          </div>
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">Email</span></label>
            <input v-model="form.email" type="email" class="input input-bordered w-full" required />
          </div>
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">Password</span></label>
            <input v-model="form.password" type="password" class="input input-bordered w-full" required />
          </div>
          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            {{ loading ? 'Creating...' : 'Register' }}
          </button>
        </form>
        <p class="text-center mt-4 text-sm">
          Already have an account?
          <NuxtLink to="/login" class="link link-primary">Log in</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>