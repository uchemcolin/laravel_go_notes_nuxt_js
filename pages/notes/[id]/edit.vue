<script setup lang="ts">
const route = useRoute()
const { apiFetch } = useApi()
const error = ref('')
const loading = ref(false)
const form = reactive({ title: '', body: '', file: null as File | null, remove_file: false })

const load = async () => {
  try {
    const n = await apiFetch<any>(`/notes/${route.params.id}`)
    form.title = n.title
    form.body = n.body
  } catch (e: any) {
    error.value = e?.data?.message || 'Note not found.'
  }
}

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
    await apiFetch(`/notes/${route.params.id}`, { method: 'POST', body: fd })
    await navigateTo(`/notes/${route.params.id}`)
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