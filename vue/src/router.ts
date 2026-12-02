import { createRouter, createWebHistory } from 'vue-router'
import DetailsView from './views/DetailsView.vue'
import HomeView from './views/HomeView.vue'
import NewPostView from './views/NewPostView.vue'
import NotFoundView from './views/NotFoundView.vue'

export const routes = [
  { path: '/', component: HomeView },
  { path: '/new-post', component: NewPostView },
  { path: '/details-post/:imdbID', component: DetailsView },
  { path: '/:pathMatch(.*)*', component: NotFoundView },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
