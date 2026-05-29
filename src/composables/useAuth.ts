import { ref } from 'vue'
import { login } from '@/services/auth/auth.service'
import { useAuthStore } from '@/stores/auth.store'

export function useAuth() {
  const loading = ref(false)
  const errorMessage = ref('')

  const authStore = useAuthStore()

  async function signIn(username: string, password: string) {
    try {
      loading.value = true
      errorMessage.value = ''

      const response = await login({ username, password })
      localStorage.setItem('access_token', response.accessToken)
      authStore.setAuth({
        user: response.user,
        accessToken: response.accessToken,
      })
      return true
    } catch (error: any) {
      errorMessage.value = error.response?.data?.message || 'Login failed'

      return false
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    errorMessage,
    signIn,
  }
}
