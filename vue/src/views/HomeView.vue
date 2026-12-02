<script setup lang="ts">
import { onMounted } from 'vue'
import PostsList from '../components/PostsList.vue'

onMounted(() => {
  document.title = 'Posts recentes · Blog Filmes'
})
</script>

<template>
  <section class="container">
    <div class="page-heading">
      <div>
        <h1>Posts recentes</h1>
        <p class="lede">Filmes e séries salvos neste navegador.</p>
      </div>
      <RouterLink to="/new-post" class="btn btn-primary">Novo post</RouterLink>
    </div>
    <PostsList />
  </section>
</template>
