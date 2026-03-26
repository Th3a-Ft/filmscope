<template>
  <div class="card">
    <img
      :src="imgTMDB + detailFilm.poster_path"
      :alt="detailFilm.title"/>
      <h3>{{detailFilm.title}}</h3>
      <p>Résumé: {{detailFilm.overview}}</p>
    <ul v-for="genre in detailFilm.genres" :key="genre.id">
      <li>{{genre.name}}</li>
    </ul>

  </div>


</template>

<script setup>

import {useRoute} from "vue-router";
import {computed, onMounted, ref} from "vue";
import {userFavoriteStore} from "@/stores/favoriteStore.js";
import {getFilmDetail, getPopularFilms} from "@/services/tmdbService.js";

const route = useRoute()
const store = userFavoriteStore();
const allFilms = store.allFilms
const imgTMDB = import.meta.env.VITE_TMDB_IMAGE_URL

const detailFilm=ref([])
const isLoading=ref(false)
const error=ref(null)

const selectedMovie = computed(()=>{
  return allFilms.find(movie => movie.id === Number(route.params.movieId))
})

const fetchDetailFilm = async (id) => {
  isLoading.value = true;
  error.value = null;
  try {
    detailFilm.value = await getFilmDetail(route.params.movieId);
  } catch (e) {
    error.value = e.message;
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchDetailFilm);


</script>
<style scoped>
.card {
  border: 1px solid darkblue;
  width: 50%;
  margin: 1rem auto;
  display: flex;
}

.card img{
  width:25%;
  margin: 1rem;
}
</style>
