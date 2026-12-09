<script setup lang="ts">
const { apiFetch } = useApi()
const error = ref('')
const message = ref('')
const loading = ref(false)
const form = reactive({ email: '' })

const submit = async () => {
  error.value = ''
  message.value = ''
  loading.value = true
  try {
    const res = await apiFetch<{ message: string }>('/forgot-password', {
      method: 'POST',
      body: form,
    })
    message.value = res.message
    form.email = ''
  } catch (e: any) {
    error.value = e?.data?.message || 'Request failed.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex items-center justify-center min-h-screen p-6">
    <div class="card w-full max-w-md bg-base-100 shadow-xl">
      <div class="card-body">
        <h1 class="card-title text-2xl mb-4">Forgot Password</h1>
        <div v-if="error" class="alert alert-error mb-4">{{ error }}</div>
        <div v-if="message" class="alert alert-success mb-4">{{ message }}</div>
        <form @submit.prevent="submit">
          <div class="form-control mb-4">
            <label class="label"><span class="label-text">Email</span></label>
            <input v-model="form.email" type="email" class="input input-bordered w-full" required />
          </div>
          <button type="submit" class="btn btn-primary w-full" :disabled="loading">
            {{ loading ? 'Sending...' : 'Send Reset Link' }}
          </button>
        </form>
        <p class="text-center mt-4 text-sm">
          <NuxtLink to="/login" class="link link-primary">Back to Login</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>