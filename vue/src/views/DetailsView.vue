<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppMessage from '../components/AppMessage.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import type { MovieFull } from '../models/movie'
import { hasValue, posterUrl, typeLabel } from '../models/movie'
import { getMovieDetails, isConfigured } from '../services/api'

const route = useRoute()
const movie = ref<MovieFull | null>(null)
const loading = ref(true)
const errorMessage = ref('')
const posterBroken = ref(false)
const apiReady = computed(() => isConfigured())

const fields = [
  { label: 'Ano', key: 'Year' },
  { label: 'Classificação', key: 'Rated' },
  { label: 'Lançamento', key: 'Released' },
  { label: 'Duração', key: 'Runtime' },
  { label: 'Gênero', key: 'Genre' },
  { label: 'Direção', key: 'Director' },
  { label: 'Roteiro', key: 'Writer' },
  { label: 'Elenco', key: 'Actors' },
  { label: 'Idioma', key: 'Language' },
  { label: 'País', key: 'Country' },
  { label: 'Prêmios', key: 'Awards' },
] as const

const imdbID = computed(() => String(route.params.imdbID || ''))

async function load() {
  loading.value = true
  errorMessage.value = ''
  movie.value = null
  posterBroken.value = false
  document.title = 'Detalhes · Blog Filmes'
  try {
    const result = await getMovieDetails(imdbID.value)
    movie.value = result
    document.title = `${result.Title} · Blog Filmes`
  } catch (error) {
    errorMessage.value = error instanceof Error && error.message ? error.message : 'Não foi possível carregar os detalhes.'
  } finally {
    loading.value = false
  }
}

watch(imdbID, () => {
  void load()
}, { immediate: true })

function fieldValue(key: (typeof fields)[number]['key']): string {
  const value = movie.value?.[key]
  return typeof value === 'string' ? value : ''
}

const poster = computed(() => {
  if (posterBroken.value || !movie.value) {
    return null
  }
  return posterUrl(movie.value.Poster)
})
</script>

<template>
  <section class="container">
    <div class="page-heading">
      <div>
        <p v-if="movie" class="eyebrow">{{ typeLabel(movie.Type) }}</p>
        <h1>{{ movie?.Title || 'Detalhes' }}</h1>
      </div>
      <RouterLink to="/" class="btn btn-outline-secondary">Voltar</RouterLink>
    </div>

    <LoadingSpinner v-if="loading" />
    <AppMessage v-if="errorMessage" kind="danger" :message="errorMessage" @close="errorMessage = ''" />

    <p v-if="movie && !loading && !apiReady" class="note">
      Esta ficha veio da amostra que acompanha o projeto. Com <code>OMDB_API_KEY</code>, os detalhes são buscados na OMDb.
    </p>

    <article v-if="movie && !loading" class="detail">
      <div class="detail__poster">
        <img
          v-if="poster"
          :src="poster"
          :alt="'Pôster de ' + movie.Title"
          @error="posterBroken = true"
        />
        <div v-else class="poster-fallback" role="img" :aria-label="'Sem pôster para ' + movie.Title">
          Sem pôster
        </div>
        <p v-if="hasValue(movie.imdbRating)" class="score">Nota IMDb {{ movie.imdbRating }}</p>
      </div>
      <div class="detail__copy">
        <p v-if="hasValue(movie.Plot)" class="plot">{{ movie.Plot }}</p>
        <p v-else class="plot muted">Sinopse indisponível para este título.</p>
        <dl class="meta-list">
          <template v-for="field in fields" :key="field.label">
            <template v-if="hasValue(fieldValue(field.key))">
              <dt>{{ field.label }}</dt>
              <dd>{{ fieldValue(field.key) }}</dd>
            </template>
          </template>
        </dl>
        <h2 v-if="movie.Ratings?.length">Notas</h2>
        <ul v-if="movie.Ratings?.length" class="ratings">
          <li v-for="rating in movie.Ratings" :key="rating.Source">
            <span>{{ rating.Source }}</span>
            <strong>{{ rating.Value }}</strong>
          </li>
        </ul>
        <p v-if="movie.imdbID" class="imdb-row">
          <a :href="'https://www.imdb.com/title/' + movie.imdbID + '/'" target="_blank" rel="noopener noreferrer">
            Ver no IMDb
          </a>
        </p>
      </div>
    </article>
  </section>
</template>
