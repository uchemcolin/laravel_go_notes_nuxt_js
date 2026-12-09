<script setup lang="ts">
// Initialize the API utility and retrieve the authentication token state.
const { apiFetch, token } = useApi()

// Track authentication errors and form submission state.
const error = ref('')
const loading = ref(false)

// Define the reactive login form.
// The device_name identifies the client application when generating an API token.
const form = reactive({
  email: '',
  password: '',
  device_name: 'Nuxt Web',
})

// Authenticate the user and request a new API access token.
const submit = async () => {
  // Clear any previous authentication errors.
  error.value = ''

  // Indicate that the login request is being processed.
  loading.value = true

  try {
    // Send the user's credentials and device name to the token endpoint.
    const res = await apiFetch<{ token: string }>('/tokens', {
      method: 'POST',
      body: form,
    })

    // Store the generated API token for subsequent authenticated requests.
    token.value = res.token

    // Redirect the authenticated user to the notes dashboard.
    await navigateTo('/notes')
  } catch (e: any) {
    // Display the authentication error or a fallback message.
    error.value = e?.data?.message || 'Login failed.'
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
        <h1 class="card-title text-2xl mb-4">Log In</h1>
        <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
        <form @submit.prevent="submit">
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">Email</span></label>
            <input v-model="form.email" type="email" class="input input-bordered w-full" required />
          </div>
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">Password</span></label>
            <input v-model="form.password" type="password" class="input input-bordered w-full" required />
          </div>
          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            {{ loading ? 'Logging in...' : 'Log In' }}
          </button>
        </form>
        <div class="flex flex-col items-center gap-2 mt-4 text-sm">
            <div class="flex gap-1">
                <span>No account?</span>
                <NuxtLink to="/register" class="link link-primary">Register</NuxtLink>
            </div>
            <NuxtLink to="/forgot-password" class="link link-primary">Forgot Password?</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>