<script setup lang="ts">
// Access the current route to retrieve the password reset token and email.
const route = useRoute()

// Initialize the API utility for communicating with the backend.
const { apiFetch } = useApi()

// Track API errors, success messages, and form submission state.
const error = ref('')
const message = ref('')
const loading = ref(false)

// Define the reactive password reset form.
// The token and email are populated from the URL query parameters.
const form = reactive({
  token: String(route.query.token || ''),
  email: String(route.query.email || ''),
  password: '',
})

// Submit the new password along with the reset token and email address.
const submit = async () => {
  // Clear previous error and success messages.
  error.value = ''
  message.value = ''

  // Indicate that the password reset request is being processed.
  loading.value = true

  try {
    // Send the password reset details to the backend API.
    const res = await apiFetch<{ message: string }>('/reset-password', {
      method: 'POST',
      body: form,
    })

    // Display the confirmation message returned by the backend.
    message.value = res.message

    // Redirect the user to the login page after a short delay.
    setTimeout(() => navigateTo('/login'), 1500)
  } catch (e: any) {
    // Display the API error or a fallback message if the reset fails.
    error.value = e?.data?.message || 'Reset failed.'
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
        <h1 class="card-title text-2xl mb-4">Set New Password</h1>
        <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
        <div v-if="message" class="alert alert-success mb-4">{{ message }}</div>
        <form @submit.prevent="submit">
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">Email</span></label>
            <input v-model="form.email" type="email" class="input input-bordered w-full" readonly />
          </div>
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">New Password</span></label>
            <input v-model="form.password" type="password" class="input input-bordered w-full" required />
          </div>
          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            {{ loading ? 'Saving...' : 'Reset Password' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>