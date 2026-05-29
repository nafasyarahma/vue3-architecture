<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  submit: [
    payload: {
      username: string
      password: string
    },
  ]
}>()

const username = ref('')
const password = ref('')

function handleSubmit() {
  emit('submit', {
    username: username.value,
    password: password.value,
  })
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <input v-model="username" placeholder="Username" />
    </div>

    <div>
      <input type="password" v-model="password" placeholder="Password" />
    </div>

    <button type="submit">Login</button>
  </form>
</template>
