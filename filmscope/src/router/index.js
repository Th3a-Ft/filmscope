import {createRouter, createWebHashHistory} from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FavoritesView from "@/views/FavoritesView.vue";
import FilmDetailView from "@/views/FilmDetailView.vue";


const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/fav',
      name: 'fav',
      component: FavoritesView,
    },
    {
      path: '/movie-detail/:movieId',
      name: 'movieDetail',
      component: FilmDetailView,
    },

  ],
})

export default router
