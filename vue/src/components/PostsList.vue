<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { MovieShort } from '../models/movie'
import { posterUrl, typeLabel } from '../models/movie'
import { deleteMovie, getMovies } from '../services/db'
import AppMessage from './AppMessage.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const movies = ref<MovieShort[]>([])
const loading = ref(true)
const errorMessage = ref('')
const pendingDeleteId = ref<string | null>(null)
const brokenPosters = ref<Set<string>>(new Set())

function loadMovies() {
  loading.value = true
  errorMessage.value = ''
  try {
    movies.value = getMovies()
  } catch {
    errorMessage.value = 'Não foi possível carregar os posts.'
  } finally {
    loading.value = false
  }
}

onMounted(loadMovies)

function confirmDelete(movie: MovieShort) {
  if (!movie.id) {
    return
  }
  loading.value = true
  try {
    deleteMovie(movie.id)
    pendingDeleteId.value = null
    movies.value = getMovies()
  } catch {
    errorMessage.value = 'Não foi possível excluir o post.'
  } finally {
    loading.value = false
  }
}

function shownPoster(movie: MovieShort): string | null {
  if (brokenPosters.value.has(movie.imdbID)) {
    return null
  }
  return posterUrl(movie.Poster)
}

function hidePoster(imdbID: string) {
  brokenPosters.value = new Set(brokenPosters.value).add(imdbID)
}
</script>

<template>
  <AppMessage v-if="errorMessage" kind="danger" :message="errorMessage" @close="errorMessage = ''" />

  <div v-if="loading" class="loading-wrap">
    <LoadingSpinner />
  </div>

  <div v-if="!loading && !errorMessage && movies.length === 0" class="empty">
    <h2>Nenhum post por aqui</h2>
    <p>Busque um filme ou uma série e salve o primeiro post.</p>
    <RouterLink to="/new-post" class="btn btn-primary">Buscar um título</RouterLink>
  </div>

  <ul v-if="!loading && movies.length" class="post-list">
    <li v-for="movie in movies" :key="movie.id || movie.imdbID">
      <article class="post-card">
        <div class="post-card__media">
          <img
            v-if="shownPoster(movie)"
            :src="shownPoster(movie) || undefined"
            :alt="'Pôster de ' + movie.Title"
            @error="hidePoster(movie.imdbID)"
          />
          <div
            v-else
            class="poster-fallback"
            role="img"
            :aria-label="'Sem pôster para ' + movie.Title"
          >
            Sem pôster
          </div>
        </div>
        <div class="post-card__body">
          <div>
            <p class="eyebrow">{{ typeLabel(movie.Type) }} · {{ movie.Year }}</p>
            <h2 class="post-card__title">{{ movie.Title }}</h2>
          </div>
          <div v-if="pendingDeleteId !== movie.id" class="post-card__actions">
            <RouterLink class="btn btn-primary btn-sm" :to="'/details-post/' + movie.imdbID">
              Detalhes<span class="visually-hidden"> de {{ movie.Title }}</span>
            </RouterLink>
            <button type="button" class="btn btn-outline-secondary btn-sm" @click="pendingDeleteId = movie.id ?? null">
              Excluir<span class="visually-hidden"> {{ movie.Title }}</span>
            </button>
          </div>
          <div
            v-else
            class="confirm"
            role="group"
            :aria-label="'Confirmar exclusão de ' + movie.Title"
            @keydown.escape="pendingDeleteId = null"
          >
            <p>Excluir este post deste navegador?</p>
            <button type="button" class="btn btn-danger btn-sm" @click="confirmDelete(movie)">Excluir</button>
            <button type="button" class="btn btn-outline-secondary btn-sm" @click="pendingDeleteId = null">Cancelar</button>
          </div>
        </div>
      </article>
    </li>
  </ul>
</template>
