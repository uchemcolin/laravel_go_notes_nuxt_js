export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie<string | null>('api_token')
  const publicPages = ['/login', '/register']
  if (!token.value && !publicPages.includes(to.path)) {
    return navigateTo('/login')
  }
  if (token.value && publicPages.includes(to.path)) {
    return navigateTo('/notes')
  }
})