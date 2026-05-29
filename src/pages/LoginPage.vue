<script setup lang="ts">
import { useRouter } from 'vue-router'
import LoginForm from '@/components/auth/LoginForm.vue'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()

const { signIn, loading, errorMessage } = useAuth()

async function handleLogin(payload: { username: string; password: string }) {
  const success = await signIn(payload.username, payload.password)

  if (success) {
    router.push('/dashboard')
  }
}
</script>

<template>
  <div>
    <h1>Login</h1>

    <LoginForm @submit="handleLogin" />

    <p v-if="loading">Loading...</p>

    <p v-if="errorMessage">
      {{ errorMessage }}
    </p>
  </div>
</template>
