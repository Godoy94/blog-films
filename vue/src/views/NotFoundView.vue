<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  document.title = 'Página não encontrada · Blog Filmes'
})
</script>

<template>
  <section class="container empty">
    <h1>Página não encontrada</h1>
    <p>Esse endereço não leva a nenhuma página do Blog Filmes.</p>
    <RouterLink to="/" class="btn btn-primary">Ir para os posts</RouterLink>
  </section>
</template>
