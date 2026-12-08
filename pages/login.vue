<script setup lang="ts">
const { apiFetch, token } = useApi()
const error = ref('')
const loading = ref(false)

const form = reactive({ email: '', password: '', device_name: 'Nuxt Web' })

const submit = async () => {
  error.value = ''
  loading.value = true
  try {
    const res = await apiFetch<{ token: string }>('/tokens', {
      method: 'POST',
      body: form,
    })
    token.value = res.token
    await navigateTo('/notes')
  } catch (e: any) {
    error.value = e?.data?.message || 'Login failed.'
  } finally {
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
        <p class="text-center mt-4 text-sm">
          No account?
          <NuxtLink to="/register" class="link link-primary">Register</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>