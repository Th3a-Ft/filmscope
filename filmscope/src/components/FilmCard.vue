<template>
  <div class="card">
    <img
      :src="imgTMDB + movie.poster_path"
      :alt="movie.title"/>
    <div>
      <h2>{{ movie.title }}</h2>
      <p>{{ movie.year }}</p>
      <p>{{ movie.rating }}</p>
      <button @click="toggleFav(movie)">
        {{ store.isFavorite(movie.id) ? 'Remove from fav' : 'Add to fav' }}
      </button>
      <br>
      <router-link :to="`/movie-detail/${movie.id}`">More</router-link>

    </div>
  </div>
</template>

<script setup>
import {userFavoriteStore} from "@/stores/favoriteStore.js";
import {onMounted, ref} from "vue";
import {getFilmDetail} from "@/services/tmdbService.js";

const imgTMDB = import.meta.env.VITE_TMDB_IMAGE_URL

const poster = ref();
const isLoading = ref(false)
const error = ref(null)

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(["addToFav"]);
const store = userFavoriteStore();

function toggleFav(film) {
  store.handleFavorite(film)
  // emit("addToFav", props.title);
}

async function fetchPoster(movie) {
  isLoading.value = true
  error.value = null
  try {
    poster.value = await getFilmDetail(movie.id)
  } catch (e) {
    error.value = e
  } finally {
    isLoading.value = false
  }

}

onMounted(fetchPoster(props.movie))


</script>

<style scoped>

h2 {
  color: darkblue;
}

.card {
  border: 1px solid darkblue;
  width: 50%;
  margin: 1rem auto;
  display: flex;
}

.card img {
  width: 25%;
  margin: 1rem;
}

button {
  height: 2rem;
}

</style>
