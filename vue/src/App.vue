<script setup lang="ts">
import AppHeader from './components/AppHeader.vue'
</script>

<template>
  <div class="app-shell">
    <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <AppHeader />
    <main id="conteudo" class="site-main">
      <RouterView />
    </main>
    <footer class="site-footer">
      <div class="container">
        <p>
          Fichas de filmes pela <a href="https://www.omdbapi.com/" rel="noopener noreferrer">OMDb API</a>. Posts salvos apenas neste navegador.
        </p>
      </div>
    </footer>
  </div>
</template>
