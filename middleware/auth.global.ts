const guestOnly = ['/login', '/register']
const publicPages = ['/forgot-password', '/reset-password']

export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie<string | null>('api_token')
  if (!token.value && !guestOnly.includes(to.path) && !publicPages.includes(to.path)) {
    return navigateTo('/login')
  }
  if (token.value && guestOnly.includes(to.path)) {
    return navigateTo('/notes')
  }
})