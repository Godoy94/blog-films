<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import AppMessage from '../components/AppMessage.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import type { MovieShort } from '../models/movie'
import { posterUrl, typeLabel } from '../models/movie'
import { isConfigured, searchMovies } from '../services/api'
import { getMovieById, postMovie } from '../services/db'

const router = useRouter()
const searchTerm = ref('')
const searchResults = ref<MovieShort[]>([])
const notice = ref('')
const errorMessage = ref('')
const loading = ref(false)
const brokenPosters = ref<Set<string>>(new Set())
const apiReady = computed(() => isConfigured())

onMounted(() => {
  document.title = 'Novo post · Blog Filmes'
})

function emptyResultNotice(): string {
  if (apiReady.value) {
    return 'Nenhum título encontrado para essa busca.'
  }
  return 'Nenhum título da amostra combina com essa busca. Com a chave da OMDb, a pesquisa alcança o catálogo inteiro.'
}

async function onSearch() {
  notice.value = ''
  errorMessage.value = ''
  const term = searchTerm.value.trim()
  if (!term) {
    loading.value = false
    searchResults.value = []
    notice.value = 'Digite um título para buscar.'
    return
  }

  loading.value = true
  try {
    const results = await searchMovies(term)
    searchResults.value = results
    notice.value = results.length === 0 ? emptyResultNotice() : ''
  } catch (error) {
    searchResults.value = []
    errorMessage.value = error instanceof Error && error.message ? error.message : 'Não foi possível buscar agora.'
  } finally {
    loading.value = false
  }
}

async function addMovie(movie: MovieShort) {
  notice.value = ''
  errorMessage.value = ''
  loading.value = true
  try {
    if (getMovieById(movie.imdbID)) {
      notice.value = `"${movie.Title}" já está nos seus posts.`
      return
    }
    postMovie(movie)
    await router.push('/')
  } catch (error) {
    errorMessage.value = error instanceof Error && error.message ? error.message : 'Não foi possível salvar o post.'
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

const resultLabel = computed(() => (searchResults.value.length === 1 ? '1 resultado' : `${searchResults.value.length} resultados`))
</script>

<template>
  <section class="container page">
    <div class="page-heading">
      <div>
        <h1>Novo post</h1>
        <p class="lede">Busque um filme ou uma série e salve o título na sua lista.</p>
      </div>
      <RouterLink to="/" class="btn btn-outline-secondary">Voltar</RouterLink>
    </div>

    <p v-if="!apiReady" class="note">
      Sem <code>OMDB_API_KEY</code>, a busca usa a amostra que vem com o projeto. Para o catálogo completo, copie <code>.env.example</code> para <code>.env</code>, preencha a chave e suba o servidor de novo. Na Vercel, cadastre a variável e gere um novo deploy. Os posts já salvos continuam disponíveis.
    </p>

    <form class="search-panel" role="search" @submit.prevent="onSearch">
      <label for="busca">Buscar filme ou série</label>
      <div class="search-form">
        <input
          id="busca"
          name="busca"
          v-model="searchTerm"
          type="search"
          class="form-control"
          placeholder="Ex.: Interestelar"
          :disabled="loading"
          autocomplete="off"
        />
        <button class="btn btn-primary" type="submit" :disabled="loading">
          {{ loading ? 'Buscando…' : 'Buscar' }}
        </button>
      </div>
    </form>

    <div v-if="loading" class="loading-wrap">
      <LoadingSpinner />
    </div>

    <AppMessage v-if="notice" :message="notice" @close="notice = ''" />
    <AppMessage v-if="errorMessage" kind="danger" :message="errorMessage" @close="errorMessage = ''" />

    <p v-if="!loading && searchResults.length" class="result-count">{{ resultLabel }}</p>

    <ul v-if="searchResults.length" class="result-list">
      <li v-for="movie in searchResults" :key="movie.imdbID">
        <article class="result">
          <div class="result__media">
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
          <div class="result__body">
            <div>
              <p class="eyebrow">{{ typeLabel(movie.Type) }} · {{ movie.Year }}</p>
              <h2>{{ movie.Title }}</h2>
            </div>
            <button type="button" class="btn btn-primary btn-sm" :disabled="loading" @click="addMovie(movie)">
              Adicionar<span class="visually-hidden"> {{ movie.Title }}</span>
            </button>
          </div>
        </article>
      </li>
    </ul>
  </section>
</template>
