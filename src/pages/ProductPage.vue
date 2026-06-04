<script setup lang="ts">
import { useProducts } from '@/composables/useProducts'



const { products, loading, error, search, currentPage, total } = useProducts()
</script>

<template>
  <div>
    <input v-model="search" placeholder="Search product..." />

    <p v-if="loading">Loading...</p>
    <p v-if="error">{{ error }}</p>

    <div v-for="product in products" :key="product.id">
      {{ product.title }}
    </div>
  </div>

  <button @click="currentPage--" :disabled="currentPage <= 1">Prev</button>
  <button @click="currentPage++">Next</button>
</template>
