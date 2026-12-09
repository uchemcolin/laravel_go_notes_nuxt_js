<script setup lang="ts">
const route = useRoute()
const { apiFetch } = useApi()
const error = ref('')
const message = ref('')
const loading = ref(false)

const form = reactive({
  token: String(route.query.token || ''),
  email: String(route.query.email || ''),
  password: '',
})

const submit = async () => {
  error.value = ''
  message.value = ''
  loading.value = true
  try {
    const res = await apiFetch<{ message: string }>('/reset-password', {
      method: 'POST',
      body: form,
    })
    message.value = res.message
    setTimeout(() => navigateTo('/login'), 1500)
  } catch (e: any) {
    error.value = e?.data?.message || 'Reset failed.'
  } finally {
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