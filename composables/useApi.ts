export const useApi = () => {
  const config = useRuntimeConfig()
  const token = useCookie<string | null>('api_token', {
    sameSite: 'lax',
    maxAge: 60 * 60 * 24, // 24 hours, matches token expiry
  })

  const apiFetch = <T>(path: string, opts: any = {}) => {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...(opts.headers || {}),
    }
    if (token.value) {
      headers.Authorization = `Bearer ${token.value}`
    }
    return $fetch<T>(`${config.public.apiBase}${path}`, {
      ...opts,
      headers,
    })
  }

  return { apiFetch, token }
}